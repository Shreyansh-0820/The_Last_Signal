document.addEventListener("DOMContentLoaded", () => {

    const campaign = document.getElementById("campaign");

    const completed = Number(
        campaign.dataset.completed || 0
    );

    const missions = [

        {
            name: "The Phishing Trap",

            description:
                "Investigate a suspicious banking email, identify phishing indicators and prevent credential theft.",

            objectives: [
                "Inspect the suspicious sender",
                "Identify social engineering techniques",
                "Execute a safe response"
            ],

            xp: 100,

            difficulty: "EASY"
        },

        {
            name: "The Infected System",

            description:
                "Investigate an infected workstation, analyse suspicious system activity and initiate malware containment.",

            objectives: [
                "Analyse system diagnostics",
                "Investigate suspicious applications",
                "Execute malware containment"
            ],

            xp: 200,

            difficulty: "MEDIUM"
        },

        {
            name: "The Final Breach",

            description:
                "Respond to a critical ransomware incident, investigate affected systems and select a secure recovery strategy.",

            objectives: [
                "Investigate encrypted systems",
                "Analyse backup and security evidence",
                "Execute a safe recovery strategy"
            ],

            xp: 300,

            difficulty: "HARD"
        }

    ];


    const cards = document.querySelectorAll(".mission");

    const launch = document.getElementById("launch-button");

    const feedback = document.getElementById("mission-feedback");

    let selectedMission = 0;


    // Update mission status

    cards.forEach((card, index) => {

        const status = card.querySelector(".mission-title small");

        const lock = card.querySelector(".lock");

        if (index < completed) {

            status.textContent = "COMPLETED";

            card.classList.add("completed");

            if (lock) lock.remove();

        } else if (index === completed) {

            status.textContent = "AVAILABLE";

            if (lock) lock.remove();

        } else {

            status.textContent = "LOCKED";

            card.classList.add("locked");

        }

    });


    // Initialize icons

    if (window.lucide) {

        lucide.createIcons();

    }


    // Update progress bar

    const progressFill = document.querySelector(".track-fill");

    if (progressFill) {

        const percentage = Math.min(
            100,
            Math.max(
                0,
                Number(progressFill.dataset.progress) || 0
            )
        );

        progressFill.style.width = `${percentage}%`;

    }


    // Select mission

    function selectMission(index) {

        selectedMission = index;

        const mission = missions[index];

        const isLocked = index > completed;

        const isCompleted = index < completed;


        cards.forEach((card, i) => {

            card.classList.toggle(
                "selected",
                i === index
            );

            card.setAttribute(
                "aria-pressed",
                String(i === index)
            );

        });


        document.getElementById("selection-counter").textContent =
            String(index + 1).padStart(2, "0") + " / 03";


        document.getElementById("mission-name").textContent =
            mission.name;


        document.getElementById("mission-description").textContent =
            mission.description;


        document.getElementById("mission-xp").textContent =
            mission.xp + " XP";


        document.getElementById("mission-difficulty").textContent =
            mission.difficulty;


        const objectives = document.getElementById(
            "objective-list"
        );

        objectives.replaceChildren();


        mission.objectives.forEach(objective => {

            const item = document.createElement("li");

            item.textContent = objective;

            objectives.appendChild(item);

        });


        launch.disabled = isLocked;

        const launchText = document.getElementById("launch-text");


        if (isCompleted) {

            launchText.textContent = "REVISIT MISSION";

            feedback.textContent =
                "Training mission successfully completed.";

        } else if (isLocked) {

            launchText.textContent =
                "COMPLETE PREVIOUS MISSION";

            feedback.textContent =
                "Complete the previous training mission to unlock access.";

        } else {

            launchText.textContent = "START MISSION";

            feedback.textContent = "";

        }


        if (!window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {

            document.getElementById("briefing").animate(

                [
                    {
                        opacity: 0.4,
                        transform: "translateY(5px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }
                ],

                {
                    duration: 350,
                    easing: "ease-out"
                }

            );

        }

    }


    // Mission card interaction

    cards.forEach((card, index) => {

        card.addEventListener("click", () => {

            selectMission(index);

        });


        card.addEventListener("keydown", event => {

            if (
                event.key === "ArrowRight" ||
                event.key === "ArrowLeft"
            ) {

                event.preventDefault();

                const direction =
                    event.key === "ArrowRight" ? 1 : -1;

                const next = (
                    selectedMission +
                    direction +
                    missions.length
                ) % missions.length;

                selectMission(next);

                cards[next].focus();

            }

        });

    });


    // Launch selected mission

    launch.addEventListener("click", () => {

        if (selectedMission > completed) return;

        window.location.href =
            `/mission/${selectedMission + 1}/`;

    });


    // Cinematic background movement

    const world = document.querySelector(".world");

    if (

        world &&

        !window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches &&

        window.matchMedia("(pointer: fine)").matches

    ) {

        document.addEventListener("mousemove", event => {

            const x = (
                event.clientX / window.innerWidth - 0.5
            ) * 20;

            const y = (
                event.clientY / window.innerHeight - 0.5
            ) * 20;

            world.style.transform =
                `translate(${x}px, ${y}px)`;

        });

    }


    // System clock

    function updateClock() {

        const clock = document.getElementById("clock");

        if (clock) {

            clock.textContent =
                new Date().toLocaleTimeString("en-GB");

        }

    }

    updateClock();

    setInterval(updateClock, 1000);


    // Automatically select current mission

    selectMission(
        Math.min(completed, missions.length - 1)
    );

});