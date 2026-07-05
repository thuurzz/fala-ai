const recordButton = document.getElementById("recordButton");
const statusText = document.getElementById("statusText");
const transcriptArea = document.getElementById("transcriptArea");
const copyButton = document.getElementById("copyButton");
const modeToggle = document.getElementById("modeToggle");

let isRecording = false;
let mediaRecorder;
let audioChunks = [];
let stream;
let recordingMode = "hold"; // "hold" or "toggle"

let OPENAI_API_KEY = "";

async function loadStoredKey() {
  try {
    const key = await window.electronAPI.getApiKey();
    if (key) {
      OPENAI_API_KEY = key;
      setStatus("CHAVE CARREGADA. PRONTO PARA TRANSCREVER.");
    }
  } catch (err) {
    console.error("Erro ao carregar chave", err);
  }
}

loadStoredKey();

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.style.color = isError ? "#ff6666" : "#E2E1DD";
}

function updateButtonLabel() {
  const label = recordButton.querySelector("span:last-child");
  if (recordingMode === "hold") {
    label.textContent = "SEGURAR PARA FALAR";
    setStatus("MODO HOLD: aperte e segure para gravar.");
  } else {
    label.textContent = isRecording ? "PARAR GRAVACAO" : "INICIAR GRAVACAO";
    setStatus(
      isRecording
        ? "Gravando... clique para parar."
        : "MODO TOGGLE: clique para iniciar."
    );
  }
}

// ---- Mode toggle ----

modeToggle.addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle-option");
  if (!btn || isRecording) return;

  recordingMode = btn.dataset.mode;
  modeToggle
    .querySelectorAll(".toggle-option")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  updateButtonLabel();
});

// ---- Recording ----

async function startRecording() {
  if (isRecording) return;

  if (!navigator.mediaDevices?.getUserMedia) {
    setStatus("NAVEGADOR NAO SUPORTA GRAVACAO.", true);
    return;
  }

  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        audioChunks.push(event.data);
      }
    };

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
      await transcribeAudio(audioBlob);
      stream.getTracks().forEach((track) => track.stop());
    };

    mediaRecorder.start();
    isRecording = true;
    recordButton.classList.add("is-recording");
    updateButtonLabel();
  } catch (error) {
    console.error(error);
    setStatus("NAO FOI POSSIVEL ACESSAR O MICROFONE.", true);
  }
}

function stopRecording() {
  if (!isRecording || !mediaRecorder) return;

  mediaRecorder.stop();
  isRecording = false;
  recordButton.classList.remove("is-recording");
  setStatus("PROCESSANDO TRANSCRICAO...");
  updateButtonLabel();
}

// ---- Button handler (mode-aware) ----

recordButton.addEventListener("pointerdown", () => {
  if (recordingMode === "hold") {
    startRecording();
  }
});

recordButton.addEventListener("pointerup", () => {
  if (recordingMode === "hold") {
    stopRecording();
  }
});

recordButton.addEventListener("pointerleave", () => {
  if (recordingMode === "hold" && isRecording) {
    stopRecording();
  }
});

recordButton.addEventListener("click", () => {
  if (recordingMode === "toggle") {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  }
});

// ---- Transcription ----

async function transcribeAudio(audioBlob) {
  if (!OPENAI_API_KEY) {
    setStatus("ADICIONE SUA CHAVE DA OPENAI.", true);
    return;
  }

  try {
    const arrayBuffer = await audioBlob.arrayBuffer();
    setStatus("ENVIANDO AUDIO PARA TRANSCRICAO...");
    const result = await window.electronAPI.transcribeAudio(arrayBuffer);
    if (!result || !result.ok) {
      console.error("transcription error", result?.error);
      setStatus("FALHA AO TRANSCREVER O AUDIO.", true);
      return;
    }
    const text = result.text || "";
    transcriptArea.value = text;
    await window.electronAPI.copyToClipboard(text);
    setStatus("TEXTO TRANSCRITO E COPIADO.");
  } catch (error) {
    console.error(error);
    setStatus("FALHA AO TRANSCREVER O AUDIO.", true);
  }
}

// ---- Copy ----

copyButton.addEventListener("click", async () => {
  const text = transcriptArea.value;
  if (!text) {
    setStatus("NAO HA TEXTO PARA COPIAR.", true);
    return;
  }
  await window.electronAPI.copyToClipboard(text);
  setStatus("TEXTO COPIADO.");
});

// ---- Toast ----

const toast = document.createElement("div");
toast.id = "toast";
toast.className = "toast";
toast.textContent = "COPIADO";
document.body.appendChild(toast);

async function showToast(message = "COPIADO") {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

const originalCopy = window.electronAPI.copyToClipboard;
window.electronAPI.copyToClipboard = async (text) => {
  const res = await originalCopy(text);
  if (res) showToast("COPIADO");
  return res;
};

// ---- API Key Modal ----

const openKeyModal = document.getElementById("openKeyModal");
const keyModal = document.getElementById("keyModal");
const saveKey = document.getElementById("saveKey");
const cancelKey = document.getElementById("cancelKey");
const deleteKey = document.getElementById("deleteKey");
const apiKeyInput = document.getElementById("apiKeyInput");

openKeyModal.addEventListener("click", async () => {
  keyModal.classList.remove("hidden");
  const existing = await window.electronAPI.getApiKey();
  apiKeyInput.value = existing || "";
});

cancelKey.addEventListener("click", () => {
  keyModal.classList.add("hidden");
});

saveKey.addEventListener("click", async () => {
  const key = apiKeyInput.value.trim();
  if (!key) {
    setStatus("INSIRA UMA CHAVE VALIDA.", true);
    return;
  }
  const ok = await window.electronAPI.setApiKey(key);
  if (ok) {
    OPENAI_API_KEY = key;
    setStatus("CHAVE SALVA. PRONTO PARA TRANSCREVER.");
    keyModal.classList.add("hidden");
  } else {
    setStatus("FALHA AO SALVAR A CHAVE.", true);
  }
});

deleteKey.addEventListener("click", async () => {
  const ok = await window.electronAPI.deleteApiKey();
  if (ok) {
    OPENAI_API_KEY = "";
    apiKeyInput.value = "";
    setStatus("CHAVE REMOVIDA.");
    keyModal.classList.add("hidden");
  } else {
    setStatus("FALHA AO REMOVER A CHAVE.", true);
  }
});
