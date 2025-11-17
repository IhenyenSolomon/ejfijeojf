const navbarContainer = document.getElementById("navbar-container");
const heroContent = document.querySelector(".hero-content");
const dropDownmenu = document.querySelector(".dropdown-menu1");
const toggleBtn = document.querySelector(".toggle-btn");
const toggleBtnIcon = document.querySelector(".toggle-btn i");
const mainMenu = document.querySelector(".main-menu");
const mainContent = document.querySelector("body");
const subMenu = document.querySelector(".submenu");
const submenuButton = document.querySelector('.submenu-btn');





window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    navbarContainer.classList.add("scrolled");
    heroContent.classList.add("scrolled");
    dropDownmenu.classList.add("scrolled");
    mainMenu.classList.add("scrolled");
  } else {
    navbarContainer.classList.remove("scrolled");
    heroContent.classList.remove("scrolled");
    dropDownmenu.classList.remove("scrolled");
    mainMenu.classList.remove("scrolled");
  }
});

toggleBtn.addEventListener("click", () =>{
mainMenu.classList.toggle('active')

  // document.body.classList.toggle("no-scroll");
  // e.stopPropagation();

const isActive = mainMenu.classList.contains('active');
if(isActive){
 toggleBtnIcon.classList = "fa-solid fa-xmark";
}
else{
 toggleBtnIcon.classList = "fa-solid fa-bars";
}
})


// Body onclick closes dropdownmenu
mainContent.addEventListener("click", () => {
  if (isActive) {
    mainMenu.classList.remove("active");
    toggleBtnIcon.className = "fa-solid fa-bars";
  }
});


// mainMenu.addEventListener("click", (e) => {
//   e.stopPropagation();
// });

submenuButton.addEventListener('click', () =>{
subMenu.classList.toggle('active')
})
