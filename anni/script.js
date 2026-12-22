const envelope = document.querySelector(".envelope")
const button = document.querySelector(".open-button")

button.addEventListener("click", function(){
    envelope.classList.add("open");
})
