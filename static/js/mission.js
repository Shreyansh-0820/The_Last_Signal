document.addEventListener("DOMContentLoaded", () => {

    const hintButton = document.getElementById("hint-button");
    const hint = document.getElementById("hint");

    if (hintButton && hint) {

        hintButton.addEventListener("click", () => {

            hint.hidden = !hint.hidden;

            hintButton.textContent = hint.hidden
                ? "REQUEST INTELLIGENCE HINT"
                : "HIDE INTELLIGENCE HINT";

        });

    }

});