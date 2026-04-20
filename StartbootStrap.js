 document.getElementById("menu").addEventListener("click", function() {
     document.getElementById("nav_Bar").classList.toggle("active");
});
document.getElementById('linkTop1').addEventListener('click', function(){
    document.getElementById('nav_Bar').style.display=('none')
});
document.getElementById('linkTop2').addEventListener('click', function(){
    document.getElementById('nav_Bar').style.display=('none')
});
document.getElementById('linkTop3').addEventListener('click', function(){
    document.getElementById('nav_Bar').style.display=('none')
});
document.getElementById('linkTop4').addEventListener('click', function(){
    document.getElementById('nav_Bar').style.display=('none')
});
document.getElementById('linkTop5').addEventListener('click', function(){
    document.getElementById('nav_Bar').style.display=('none')
});
document.getElementById('menu').addEventListener('click', function(){
    document.getElementById('menu').style.border=('2px solid gray')
});

document.getElementById('portifolio_Img1').addEventListener('click', function () {
        document.getElementById('relogio').style.display = ('flex');
 });

 document.getElementById('content_button').addEventListener('click', function () {
        document.getElementById('relogio').style.display = ('none');
 });

  document.getElementById('botao_fechar').addEventListener('click', function () {
        document.getElementById('relogio').style.display = ('none');
 });



document.getElementById('portifolio_Img2').addEventListener('click', function () {
        document.getElementById('relogio2').style.display = ('flex');
 });
  document.getElementById('content_button2').addEventListener('click', function () {
        document.getElementById('relogio2').style.display = ('none');
 });

  document.getElementById('botao_fechar2').addEventListener('click', function () {
        document.getElementById('relogio2').style.display = ('none');
 });


 document.getElementById('portifolio_Img3').addEventListener('click', function () {
        document.getElementById('relogio3').style.display = ('flex');
 });
  document.getElementById('content_button3').addEventListener('click', function () {
        document.getElementById('relogio3').style.display = ('none');
 });

  document.getElementById('botao_fechar3').addEventListener('click', function () {
        document.getElementById('relogio3').style.display = ('none');
 });



  document.getElementById('portifolio_Img4').addEventListener('click', function () {
        document.getElementById('relogio4').style.display = ('flex');
 });
  document.getElementById('content_button4').addEventListener('click', function () {
        document.getElementById('relogio4').style.display = ('none');
 });

  document.getElementById('botao_fechar4').addEventListener('click', function () {
        document.getElementById('relogio4').style.display = ('none');
 });


  document.getElementById('portifolio_Img5').addEventListener('click', function () {
        document.getElementById('relogio5').style.display = ('flex');
 });
  document.getElementById('content_button5').addEventListener('click', function () {
        document.getElementById('relogio5').style.display = ('none');
 });

  document.getElementById('botao_fechar5').addEventListener('click', function () {
        document.getElementById('relogio5').style.display = ('none');
 });



  document.getElementById('portifolio_Img6').addEventListener('click', function () {
        document.getElementById('relogio6').style.display = ('flex');
        document.body.style.overflow = 'hidden';
 });
  document.getElementById('content_button6').addEventListener('click', function () {
        document.getElementById('relogio6').style.display = ('none');
 });

  document.getElementById('botao_fechar6').addEventListener('click', function () {
        document.getElementById('relogio6').style.display = ('none');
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