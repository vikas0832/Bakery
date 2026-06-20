var togglebttn = document.querySelector("#togglebttn")
var navBar = document.querySelector("header ul")

togglebttn.addEventListener(
    "click",
    function () {
        navBar.classList.toggle("open")
    }
)
