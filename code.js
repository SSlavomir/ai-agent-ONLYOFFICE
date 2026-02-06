/* global window, document, Asc */

window.Asc.plugin.init = function () {
  const generateBtn = document.getElementById("generateBtn");
  const promptInput = document.getElementById("prompt");
  const statusDiv = document.getElementById("status");

  generateBtn.addEventListener("click", async function () {
    const prompt = promptInput.value.trim();
    if (!prompt) {
      statusDiv.textContent = "Zadaj požiadavku.";
      return;
    }

    statusDiv.textContent = "Generujem cez Ollama (gemma3:12b)...";

    try {
      const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gemma3:12b",
          prompt: prompt,
          stream: false
        })
      });

      if (!response.ok) {
        statusDiv.textContent = "Chyba pri volaní Ollama API: " + response.status;
        return;
      }

      const data = await response.json();

      // Ollama pri stream:false vráti objekt s fieldom "response"
      const text = data.response || "";
      if (!text) {
        statusDiv.textContent = "Ollama nevrátila žiadny text.";
        return;
      }

      statusDiv.textContent = "Hotovo, vkladám do dokumentu...";

      window.Asc.plugin.executeCommand("insertText", text);

      statusDiv.textContent = "Text vložený.";
    } catch (e) {
      console.error(e);
      statusDiv.textContent = "Chyba pri komunikácii s Ollama: " + e.message;
    }
  });
};

window.Asc.plugin.button = function (id) {
  // Zavrie plugin, keď používateľ klikne na X v paneli
  if (id === "close") {
    window.Asc.plugin.executeCommand("close", "");
  }
};