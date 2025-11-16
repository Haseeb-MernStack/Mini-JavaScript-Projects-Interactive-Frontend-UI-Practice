const buttons = document.querySelectorAll(".color-btn");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const selectedColor = btn.getAttribute("data-color");
        document.body.style.backgroundColor = selectedColor;
    });
});
