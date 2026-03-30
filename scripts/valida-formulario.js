// Dentro do seu document.addEventListener('DOMContentLoaded', ... )

const form = document.getElementById('form-contato');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento da página

        // Simulação de envio
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = "Enviando...";
        btn.style.opacity = "0.7";
        btn.disabled = true;

        setTimeout(() => {
            alert("Sua mensagem foi enviada com sucesso para a redação da Arena!");
            form.reset();
            btn.innerText = originalText;
            btn.style.opacity = "1";
            btn.disabled = false;
        }, 1500);
    });
}