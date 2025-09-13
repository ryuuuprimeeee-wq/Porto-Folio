const menu = document.querySelector('.menu');
const hamburgerMenu = document.querySelector('.humberger-menu');
const iconBars = document.querySelector('.icon-bars');
const iconClose = document.querySelector('.icon-close');

hamburgerMenu.addEventListener('click', displayMenu);
Menu.addEventListener('click', displayMenu);
function displayMenu(){
    if(menu.classList.contains('tampil')) {
        menu.classList.remove('tampil');
        iconBars.Style.display = 'inline';
        iconClose.Style.display = 'none';
    }else {
        menu.classList.add('tampil');
        iconBars.Style.display = 'none';
        iconClose.Style.display ='inline';
    }
}