const menuIcon = document.querySelector('.menu-icon');
const headerNav = document.querySelector('.menu-nav');
const closeIcon = document.querySelector('.close-icon');

menuIcon.addEventListener('click', () => {
  headerNav.classList.remove('menu-nav');
  headerNav.classList.add('menu-nav__active');
  menuIcon.style.display = "none";
  closeIcon.style.display = "block";

});

closeIcon.addEventListener('click', () => {
  headerNav.classList.remove('menu-nav__active');
  headerNav.classList.add('menu-nav');
  menuIcon.style.display = "block";
  closeIcon.style.display = "none";

});

window.addEventListener('resize', () => {
  if(window.innerWidth > 330){
    menuIcon.style.display = "";
    closeIcon.style.display = "";
    headerNav.classList.remove('menu-nav__active');
    headerNav.classList.add('menu-nav');
  }

});