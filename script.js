

// function menuOpen () {
//     const menuNav = document.querySelector(".nav-menu") ;

//     if(menuNav.style.display ===   "none"){
//         menuNav.style.display = 'block'
//     } else{
//         menuNav.style.display = 'none'
//     }
// }


const menuOpen = () => {
    const menuNav = document.querySelector(".nav-menu");
 

    if(menuNav.style.display === "none"){
        menuNav.style.display = "block"; 
    } else{
        menuNav.style.display = "none" 
    }
}


