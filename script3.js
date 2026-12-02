function changeText() {
    document.getElementById("heading").textContent = "welcome to javascript events!";
}
// most modern js
let button =document.getElementById("mybtn");
button.addEventListener("click")
    function() {
        alert("Button clicked!");
    }