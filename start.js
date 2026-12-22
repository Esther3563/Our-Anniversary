const noButton = document.getElementById("noButton");

noButton.addEventListener("mouseover", function() {

    const x = Math.random() * 250 - 125;
    const y = Math.random() * 150 - 75;

    noButton.style.transform = `translate(${x}px, ${y}px)`;

});z