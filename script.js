// script.js
// -------------------------------------------
// Ser Milionário é Fácil — Interatividade & UX
// -------------------------------------------

// Animação de entrada suave nos artigos
window.addEventListener('DOMContentLoaded', () => {
    const artigos = document.querySelectorAll('article');
    artigos.forEach((artigo, i) => {
        setTimeout(() => {
            artigo.style.opacity = '1';
            artigo.style.transform = 'translateY(0)';
        }, i * 150);
    });
});

// Rolagem suave para o topo
const btnTop = document.createElement('button');
btnTop.innerHTML = '⬆';
btnTop.classList.add('btn-top');
document.body.appendChild(btnTop);

btnTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        btnTop.classList.add('visible');
    } else {
        btnTop.classList.remove('visible');
    }
});

// Efeito hover sonoro opcional (simbolizando "dinheiro entrando")
const btns = document.querySelectorAll('.btn');
btns.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-cash-register-purchase-829.mp3');
        audio.volume = 0.2;
        audio.play();
    });
});

// Mensagem motivacional diária (baseada na data)
const mensagens = [
    "Invista em conhecimento, ele paga os melhores juros.",
    "O sucesso é construído quando ninguém está olhando.",
    "Rico não é quem ganha muito, é quem gasta pouco e investe bem.",
    "Cada real economizado é um soldado a mais na batalha pela liberdade.",
    "O dinheiro é consequência, o valor é o que vem primeiro."
];

const hoje = new Date().getDate();
const mensagem = mensagens[hoje % mensagens.length];

const motivacional = document.createElement('div');
motivacional.classList.add('motivacional');
motivacional.innerText = mensagem;
document.body.appendChild(motivacional);
