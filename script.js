// CLOSING POP UP NAV

var closepopup = document.getElementById("close-popup")// SELECTING SPAN TAG..

closepopup.addEventListener("click", function(){
    document.getElementById("popup_nav").style.display="none" // SELCTING POP NAV AND STYLE IT..
})

var likebtn = document.querySelectorAll(".like-button")

likebtn.forEach(function(btn){

    btn.addEventListener("click", function(){

        if(btn.src.includes("blackheart")){
            btn.src="https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/icons/redheart.png"
        }
        else{
            btn.src="https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/icons/blackheart.png"
        }

    })

})

var menubar = document.querySelector(".menu-bar")

var closenav = document.getElementById("close_pop")

var sidenav = document.querySelector(".side_nav")

menubar.addEventListener("click", function(){
    sidenav.style.left="0"
})

closenav.addEventListener("click", function(){
    sidenav.style.left="-50%"
})

