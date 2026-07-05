const { app, BrowserWindow, ipcMain, clipboard, shell } = require("electron");
const path = require("path");
const fs = require("fs");

// Carrega variáveis de ambiente do .env (opcional)
try {
  require("dotenv").config();
} catch (_) {
  // dotenv não instalado — ignora
}

let keytar = null;
try {
  keytar = require("keytar");
} catch (e) {
  console.warn(
    "keytar not available, falling back to file-based secure storage"
  );
}

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 820,
    resizable: false,
    maximizable: false,
    minimizable: true,
    title: "Fala AI",
    backgroundColor: "#0d0f1b",
    webPreferences: {
      preload: path.join(__dirname, "src", "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile(path.join(__dirname, "src", "index.html"));
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

ipcMain.handle("copy-to-clipboard", async (_event, text) => {
  clipboard.writeText(text);
  return true;
});

ipcMain.handle("open-external", async (_event, url) => {
  await shell.openExternal(url);
  return true;
});

const SERVICE_NAME = "fala-ai";
const ACCOUNT_NAME = "openai-api-key";

const configFile = () => path.join(app.getPath("userData"), "config.json");

ipcMain.handle("set-api-key", async (_event, apiKey) => {
  if (!apiKey) return false;
  try {
    if (keytar) {
      await keytar.setPassword(SERVICE_NAME, ACCOUNT_NAME, apiKey);
      return true;
    }
    const cfg = { apiKey };
    const p = configFile();
    fs.writeFileSync(p, JSON.stringify(cfg, null, 2), { mode: 0o600 });
    return true;
  } catch (err) {
    console.error("Failed to set api key", err);
    return false;
  }
});

ipcMain.handle("get-api-key", async () => {
  try {
    if (keytar) {
      const key = await keytar.getPassword(SERVICE_NAME, ACCOUNT_NAME);
      if (key) return key;
    } else {
      const p = configFile();
      if (fs.existsSync(p)) {
        const raw = fs.readFileSync(p, "utf8");
        const cfg = JSON.parse(raw);
        if (cfg.apiKey) return cfg.apiKey;
      }
    }
    // Fallback: variável de ambiente
    return process.env.OPENAI_API_KEY || null;
  } catch (err) {
    console.error("Failed to get api key", err);
    return process.env.OPENAI_API_KEY || null;
  }
});

ipcMain.handle("delete-api-key", async () => {
  try {
    if (keytar) {
      const result = await keytar.deletePassword(SERVICE_NAME, ACCOUNT_NAME);
      return result;
    }
    const p = configFile();
    if (fs.existsSync(p)) {
      fs.unlinkSync(p);
      return true;
    }
    return false;
  } catch (err) {
    console.error("Failed to delete api key", err);
    return false;
  }
});

// Transcription handler: receives ArrayBuffer from renderer, writes temp file,
// calls OpenAI SDK to transcribe, returns text.
ipcMain.handle("transcribe-audio", async (_event, arrayBuffer) => {
  try {
    const apiKey = (() => {
      if (keytar) {
        try {
          return keytar.getPassword(SERVICE_NAME, ACCOUNT_NAME);
        } catch (_) {}
      }
      const p = configFile();
      if (fs.existsSync(p)) {
        try {
          const raw = fs.readFileSync(p, "utf8");
          const cfg = JSON.parse(raw);
          if (cfg.apiKey) return cfg.apiKey;
        } catch (_) {}
      }
      return process.env.OPENAI_API_KEY || null;
    })();

    if (!apiKey) {
      throw new Error("API key not configured");
    }

    // Write ArrayBuffer to temp file
    const tmpPath = path.join(
      app.getPath("temp"),
      `fala-ai-${Date.now()}.webm`
    );
    const buffer = Buffer.from(arrayBuffer);
    fs.writeFileSync(tmpPath, buffer);

    // Use OpenAI SDK to transcribe
    let OpenAI;
    try {
      OpenAI = require("openai");
    } catch (e) {
      throw new Error("OpenAI SDK not installed");
    }

    const client = new OpenAI({ apiKey });

    // audio.transcriptions.create with file stream
    const resp = await client.audio.transcriptions.create({
      file: fs.createReadStream(tmpPath),
      model: "whisper-1",
    });

    // Clean up temp file
    try {
      fs.unlinkSync(tmpPath);
    } catch (e) {
      /* ignore */
    }

    // Response shape depends on SDK; assume resp.text
    const text = resp?.text || (resp?.data && resp.data[0]?.text) || "";
    return { ok: true, text };
  } catch (err) {
    console.error("transcription failed", err);
    return { ok: false, error: String(err) };
  }
});
