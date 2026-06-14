// CLOSING POP UP NAV

var closepopup = document.getElementById("close-popup")// SELECTING SPAN TAG..

closepopup.addEventListener("click", function () {
    document.getElementById("popup_nav").style.display = "none" // SELCTING POP NAV AND STYLE IT..
})

var likebtn = document.querySelectorAll(".like-button")

likebtn.forEach(function (btn) {

    btn.addEventListener("click", function () {

        if (btn.src.includes("blackheart")) {
            btn.src = "https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/icons/redheart.png"
        }
        else {
            btn.src = "https://errormakesclever.github.io/Nostra-Ecommerce-Js/img/icons/blackheart.png"
        }

    })

})

var menubar = document.querySelector(".menu-bar")

var closenav = document.getElementById("close_pop")

var sidenav = document.querySelector(".side_nav")

menubar.addEventListener("click", function () {
    sidenav.style.left = "0"
})

closenav.addEventListener("click", function () {
    sidenav.style.left = "-50%"
})


//---------------------------


var search =
    document.getElementById(
        "search"
    )

var products =
    document.querySelectorAll(
        ".product_sec"
    )

var checks =
    document.querySelectorAll(
        'input[type="checkbox"]'
    )



function filterProducts() {


    var searchText =
        search.value
            .toLowerCase()


    var selected = []


    checks.forEach(
        function (box) {

            if (box.checked) {

                selected.push(
                    box.value
                )

            }

        }
    )



    products.forEach(
        function (product) {


            var name =
                product.dataset.name
                    .toLowerCase()



            var matchSearch =

                name.includes(
                    searchText
                )



            var matchCheck =

                selected.length === 0 ||

                selected.some(
                    function (item) {

                        return name.includes(
                            item
                        )

                    }
                )



            if (
                matchSearch
                &&
                matchCheck
            ) {

                product.style.display =
                    "block"

            }

            else {

                product.style.display =
                    "none"

            }

        }

    )

}



search.addEventListener(
    "keyup",
    filterProducts
)



checks.forEach(
    function (box) {

        box.addEventListener(
            "change",
            filterProducts
        )

    })

