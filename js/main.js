/*=============== SHOW MENU ===============*/
const showMenu = (toggleId, navId) =>{
   const toggle = document.getElementById(toggleId),
         nav = document.getElementById(navId)

   toggle.addEventListener('click', () =>{
       // Add show-menu class to nav menu
       nav.classList.toggle('show-menu')
       

       // Add show-icon to show and hide the menu icon
       toggle.classList.toggle('show-icon')

   })
}

showMenu('nav-toggle','nav-menu');

function closeAllSubMenus(){
    var submenus = document.querySelectorAll('[id^="dropdown"]');
    console.log(submenus);
    console.log("before the loop");
    for(const menu of submenus){
        console.log("hello world");
        console.log(menu.className);
        console.log(menu.id);
    }
}

function closeMenu(toggleId, navId) {
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId);

    nav.classList.remove('show-menu');
    toggle.classList.remove('show-icon');
    closeAllSubMenus();
}

function checkWindowSize() {
    if(window.innerWidth > 1118){
        closeMenu('nav-toggle', 'nav-menu');
    }
}

window.onresize = checkWindowSize;