document.addEventListener("DOMContentLoaded", () => {

    if (window.lucide) {
        lucide.createIcons();
    }

    const cards = document.querySelectorAll(".incident-card");

    const panel = document.getElementById("response-panel");

    const message = document.getElementById("response-message");

    const stepsContainer = document.getElementById("recovery-steps");

    let requestId = 0;


    function updateProgress() {

        const checkboxes = stepsContainer.querySelectorAll(
            "input[type=checkbox]"
        );

        const completed = Array.from(checkboxes).filter(
            checkbox => checkbox.checked
        ).length;

        const total = checkboxes.length;

        const percentage = total
            ? (completed / total) * 100
            : 0;

        document.getElementById("recovery-count").textContent =
            `${completed} of ${total} steps marked complete`;

        document.getElementById("recovery-fill").style.width =
            `${percentage}%`;

    }


    function renderList(id, items) {

        const list = document.getElementById(id);

        list.replaceChildren();

        items.forEach(item => {

            const li = document.createElement("li");

            li.textContent = item;

            list.appendChild(li);

        });

    }


    function displayIncident(data) {

        document.getElementById("incident-title").textContent =
            data.title;

        document.getElementById("incident-priority").textContent =
            data.priority;

        document.getElementById("immediate-action").textContent =
            data.immediate_action;

        stepsContainer.replaceChildren();

        data.steps.forEach((step, index) => {

            const label = document.createElement("label");

            label.className = "recovery-step";

            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";

            checkbox.addEventListener(
                "change",
                updateProgress
            );

            const text = document.createElement("span");

            text.textContent = `${index + 1}. ${step}`;

            label.append(checkbox, text);

            stepsContainer.appendChild(label);

        });

        renderList("avoid-list", data.avoid);

        renderList("prevention-list", data.prevention);

        updateProgress();

        panel.hidden = false;

        panel.scrollIntoView({

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"

        });

    }


    cards.forEach(card => {

        card.addEventListener("click", async () => {

            const currentRequest = ++requestId;

            cards.forEach(item => {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });

            card.classList.add("active");

            card.setAttribute("aria-pressed", "true");

            panel.hidden = true;

            message.textContent =
                "Retrieving incident response protocol...";

            try {

                const response = await fetch(card.dataset.api, {

                    method: "GET",

                    headers: {
                        "Accept": "application/json"
                    }

                });

                if (!response.ok) {

                    throw new Error("Unable to load incident.");

                }

                const data = await response.json();

                if (currentRequest !== requestId) return;

                displayIncident(data);

                message.textContent = "";

            } catch (error) {

                if (currentRequest !== requestId) return;

                message.textContent =
                    "Unable to retrieve guidance. Please try again.";

            }

        });

    });

});