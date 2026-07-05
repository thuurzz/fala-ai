const recordButton = document.getElementById("recordButton");
const statusText = document.getElementById("statusText");
const transcriptArea = document.getElementById("transcriptArea");
const copyButton = document.getElementById("copyButton");

let isRecording = false;
let mediaRecorder;
let audioChunks = [];
let stream;

let OPENAI_API_KEY = "";

async function loadStoredKey() {
  try {
    const key = await window.electronAPI.getApiKey();
    if (key) {
      OPENAI_API_KEY = key;
      setStatus("Chave da OpenAI carregada. Pronto para transcrever.");
    }
  } catch (err) {
    console.error("Erro ao carregar chave", err);
  }
}

loadStoredKey();

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.style.color = isError ? "#ff8a80" : "#8b93b5";
}

async function startRecording() {
  if (isRecording) return;

  if (!navigator.mediaDevices?.getUserMedia) {
    setStatus("Seu navegador não suporta gravação de áudio.", true);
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
    setStatus("Gravando... solte para finalizar.");
  } catch (error) {
    console.error(error);
    setStatus("Não foi possível acessar o microfone.", true);
  }
}

function stopRecording() {
  if (!isRecording || !mediaRecorder) return;

  mediaRecorder.stop();
  isRecording = false;
  recordButton.classList.remove("is-recording");
  setStatus("Processando transcrição...");
}

async function transcribeAudio(audioBlob) {
  if (!OPENAI_API_KEY) {
    setStatus(
      "Adicione sua chave da OpenAI para habilitar a transcrição.",
      true
    );
    return;
  }

  try {
    const arrayBuffer = await audioBlob.arrayBuffer();
    setStatus("Enviando áudio para transcrição...");
    const result = await window.electronAPI.transcribeAudio(arrayBuffer);
    if (!result || !result.ok) {
      console.error("transcription error", result?.error);
      setStatus("Falha ao transcrever o áudio.", true);
      return;
    }
    const text = result.text || "";
    transcriptArea.value = text;
    await window.electronAPI.copyToClipboard(text);
    setStatus("Texto transcrito e copiado para a área de transferência.");
  } catch (error) {
    console.error(error);
    setStatus("Falha ao transcrever o áudio.", true);
  }
}

recordButton.addEventListener("pointerdown", startRecording);
recordButton.addEventListener("pointerup", stopRecording);
recordButton.addEventListener("pointerleave", () => {
  if (isRecording) {
    stopRecording();
  }
});

copyButton.addEventListener("click", async () => {
  const text = transcriptArea.value;
  if (!text) {
    setStatus("Não há texto para copiar.", true);
    return;
  }
  await window.electronAPI.copyToClipboard(text);
  setStatus("Texto copiado para a área de transferência.");
});

// Toast helper
const toast = document.createElement("div");
toast.id = "toast";
toast.className = "toast";
toast.textContent = "Copiado para a área de transferência";
document.body.appendChild(toast);

async function showToast(message = "Copiado") {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

// show toast when copy happens programmatically too
const originalCopy = window.electronAPI.copyToClipboard;
window.electronAPI.copyToClipboard = async (text) => {
  const res = await originalCopy(text);
  if (res) showToast("Texto copiado");
  return res;
};

// API Key modal interactions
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
    setStatus("Insira uma chave válida.", true);
    return;
  }
  const ok = await window.electronAPI.setApiKey(key);
  if (ok) {
    OPENAI_API_KEY = key;
    setStatus("Chave salva com segurança. Pronto para transcrever.");
    keyModal.classList.add("hidden");
  } else {
    setStatus("Falha ao salvar a chave.", true);
  }
});

deleteKey.addEventListener("click", async () => {
  const ok = await window.electronAPI.deleteApiKey();
  if (ok) {
    OPENAI_API_KEY = "";
    apiKeyInput.value = "";
    setStatus("Chave removida do sistema.");
    keyModal.classList.add("hidden");
  } else {
    setStatus("Falha ao remover a chave.", true);
  }
});
