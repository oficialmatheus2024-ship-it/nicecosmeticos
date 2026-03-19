let btnAbrir = document.getElementById('btn-abrir');
let menuMobile = document.getElementById('menu-mobile');
let overlay =document.getElementById('overlay-menu');

btnAbrir.addEventListener('click', ()=>{
    menuMobile.classList.add('abrir-menu')
})

menuMobile.addEventListener('click', ()=>{
    menuMobile.classList.remove('abrir-menu')
})

overlay.addEventListener('click', ()=>{
    menuMobile.classList.remove('abrir-menu')
})

document.querySelectorAll('a[href*="instagram.com"]').forEach(link => {
    link.addEventListener('click', function (e) {
        if (/Android|iPhone/i.test(navigator.userAgent)) {
            e.preventDefault();
            window.location.href = "instagram://user?username=nicecosmeticos_";
            setTimeout(() => {
                window.location.href = this.href;
            }, 1500);
        }
    });
});

function enviarWhatsApp() {
    const nome = document.querySelector('input[placeholder="Seu Nome."]').value;
    const mensagem = document.querySelector('textarea').value;

    const texto = `Olá, me chamo(a) ${nome}. ${mensagem}`;
    const url = `https://wa.me/5567991076602?text=${encodeURIComponent(texto)}`;
    

    window.open(url, '_blank');
}