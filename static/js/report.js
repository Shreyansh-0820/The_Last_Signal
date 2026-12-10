document.addEventListener("DOMContentLoaded", () => {

    // Initialize Lucide icons

    if (window.lucide) {

        lucide.createIcons();

    }


    // Dynamic security score ring

    const scoreRing = document.querySelector(".score-ring");

    if (scoreRing) {

        const score = Math.min(

            100,

            Math.max(

                0,

                Number(scoreRing.dataset.score) || 0

            )

        );

        let color;

        if (score >= 80) {

            color = "#52d69a";

        } else if (score >= 50) {

            color = "#d9ab65";

        } else {

            color = "#ff7777";

        }

        scoreRing.style.setProperty(

            "--score-color",

            color

        );

        scoreRing.style.setProperty(

            "--score-angle",

            `${score * 3.6}deg`

        );

    }


    // Print / Save as PDF

    const printButton = document.getElementById("print-report");

    if (printButton) {

        printButton.addEventListener("click", () => {

            window.print();

        });

    }

});