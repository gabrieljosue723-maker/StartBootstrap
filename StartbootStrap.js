 document.getElementById("menu").addEventListener("click", function() {
     document.getElementById("nav_Bar").classList.toggle("active");
});
document.querySelectorAll('.nav_Bar .linkTop').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('nav_Bar').classList.remove('active');
    });
});
document.querySelectorAll('.nav_Bar .linkTop').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('nav_Bar').classList.remove('active');
    });
});
document.querySelectorAll('.nav_Bar .linkTop').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('nav_Bar').classList.remove('active');
    });
});
document.querySelectorAll('.nav_Bar .linkTop').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('nav_Bar').classList.remove('active');
    });
});
document.querySelectorAll('.nav_Bar .linkTop').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('nav_Bar').classList.remove('active');
    });
});
document.getElementById('menu').addEventListener('click', function(){
    document.getElementById('menu').style.border=('2px solid gray')
});
// Abrir
document.getElementById('portifolio_Img1').addEventListener('click', function () {
    document.getElementById('relogio').classList.add('aberto');
    document.body.style.overflow = 'hidden';
});

// Fechar (botão X e botão CLOSE PROJECT)
document.getElementById('botao_fechar').addEventListener('click', function () {
    document.getElementById('relogio').classList.remove('aberto');
    document.body.style.overflow = '';
});

document.getElementById('content_button').addEventListener('click', function () {
    document.getElementById('relogio').classList.remove('aberto');
    document.body.style.overflow = '';
});


// Abrir
document.getElementById('portifolio_Img2').addEventListener('click', function () {
    document.getElementById('relogio2').classList.add('aberto');
    document.body.style.overflow = 'hidden';
});

// Fechar (botão X e botão CLOSE PROJECT)
document.getElementById('botao_fechar2').addEventListener('click', function () {
    document.getElementById('relogio2').classList.remove('aberto');
    document.body.style.overflow = '';
});

document.getElementById('content_button2').addEventListener('click', function () {
    document.getElementById('relogio2').classList.remove('aberto');
    document.body.style.overflow = '';
});

// Abrir
document.getElementById('portifolio_Img3').addEventListener('click', function () {
    document.getElementById('relogio3').classList.add('aberto');
    document.body.style.overflow = 'hidden';
});

// Fechar (botão X e botão CLOSE PROJECT)
document.getElementById('botao_fechar3').addEventListener('click', function () {
    document.getElementById('relogio3').classList.remove('aberto');
    document.body.style.overflow = '';
});

document.getElementById('content_button3').addEventListener('click', function () {
    document.getElementById('relogio3').classList.remove('aberto');
    document.body.style.overflow = '';
});

// Abrir
document.getElementById('portifolio_Img4').addEventListener('click', function () {
    document.getElementById('relogio4').classList.add('aberto');
    document.body.style.overflow = 'hidden';
});

// Fechar (botão X e botão CLOSE PROJECT)
document.getElementById('botao_fechar4').addEventListener('click', function () {
    document.getElementById('relogio4').classList.remove('aberto');
    document.body.style.overflow = '';
});

document.getElementById('content_button4').addEventListener('click', function () {
    document.getElementById('relogio4').classList.remove('aberto');
    document.body.style.overflow = '';
});


// Abrir
document.getElementById('portifolio_Img5').addEventListener('click', function () {
    document.getElementById('relogio5').classList.add('aberto');
    document.body.style.overflow = 'hidden';
});

// Fechar (botão X e botão CLOSE PROJECT)
document.getElementById('botao_fechar5').addEventListener('click', function () {
    document.getElementById('relogio5').classList.remove('aberto');
    document.body.style.overflow = '';
});

document.getElementById('content_button5').addEventListener('click', function () {
    document.getElementById('relogio5').classList.remove('aberto');
    document.body.style.overflow = '';
});



// Abrir
document.getElementById('portifolio_Img6').addEventListener('click', function () {
    document.getElementById('relogio6').classList.add('aberto');
    document.body.style.overflow = 'hidden';
});

// Fechar (botão X e botão CLOSE PROJECT)
document.getElementById('botao_fechar6').addEventListener('click', function () {
    document.getElementById('relogio6').classList.remove('aberto');
    document.body.style.overflow = '';
});

document.getElementById('content_button6').addEventListener('click', function () {
    document.getElementById('relogio6').classList.remove('aberto');
    document.body.style.overflow = '';
});



const form = document.querySelector('form');

const nome = document.getElementById('nome');
const mail = document.getElementById('mail');
const phone = document.getElementById('phone');
const message = document.getElementById('message');
const btn = document.getElementById('btn');

btn.disabled = true;

function validar(){
    if(
        nome.value.trim() !== '' &&
        mail.value.trim() !== '' &&
        phone.value.trim() !== '' &&
        message.value.trim() !== ''
    ){
        btn.disabled = false;
    } else {
        btn.disabled = true;
    }
}

nome.addEventListener('input', validar);
mail.addEventListener('input', validar);
phone.addEventListener('input', validar);
message.addEventListener('input', validar);

form.addEventListener('submit', function(e){
    if(btn.disabled){
        e.preventDefault();
    }
});

window.addEventListener("scroll", function(){
    document.querySelector('#header').classList.toggle('rolagem', window.scrollY >0)
})
const sections = document.querySelectorAll('#services, #portifolio, #about, #team, #contact');
const links = document.querySelectorAll('.linkTop');

function activateLink() {
    let current = "";

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (window.scrollY >= top - 250 && window.scrollY < top + height - 250) {
            current = section.id;
        }
    });

    links.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", activateLink);
window.addEventListener("load", activateLink);