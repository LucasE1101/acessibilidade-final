document.addEventListener('DOMContentLoaded', () => {
    const toggleReadModeButton = document.getElementById('toggleReadMode');
    const contentToRead = document.getElementById('content-to-read');
    let isReading = false;
    let currentUtterance = null;

    if (!('speechSynthesis' in window)) {
        toggleReadModeButton.disabled = true;
        toggleReadModeButton.textContent = 'Leitura Indisponível';
        return;
    }

    toggleReadModeButton.addEventListener('click', () => {
        if (isReading) {
            window.speechSynthesis.cancel();
            isReading = false;
            toggleReadModeButton.textContent = '🔊 Ler Conteúdo';
            toggleReadModeButton.style.background = '#6ae3ff';
        } else {
            lerConteudo();
            isReading = true;
            toggleReadModeButton.textContent = '⏹️ Parar Leitura';
            toggleReadModeButton.style.background = '#ff6a6a';
        }
    });

    function lerConteudo() {
        const texto = contentToRead.innerText;

        currentUtterance = new SpeechSynthesisUtterance(texto);
        currentUtterance.lang = 'pt-BR';
        currentUtterance.rate = 1;
        currentUtterance.pitch = 1;

        currentUtterance.onend = () => {
            isReading = false;
            toggleReadModeButton.textContent = '🔊 Ler Conteúdo';
            toggleReadModeButton.style.background = '#6ae3ff';
        };

        window.speechSynthesis.speak(currentUtterance);
    }
});
