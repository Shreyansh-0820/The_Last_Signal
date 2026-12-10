document.addEventListener("DOMContentLoaded", () => {

    if (window.lucide) {
        lucide.createIcons();
    }

    const form = document.getElementById("assessment-form");

    const apiUrl = form.dataset.api;

    const submitButton = document.getElementById("submit-button");

    const message = document.getElementById("form-message");

    const csrfToken = form.querySelector(
        "[name=csrfmiddlewaretoken]"
    ).value;

    const fields = [
        "two_factor_auth",
        "unique_passwords",
        "software_updates",
        "regular_backups",
        "verify_links",
        "reporting_awareness"
    ];


    function displayResult(data) {

        const assessment = data.assessment;

        if (!assessment) return;

        const score = assessment.score;

        const ring = document.getElementById("score-ring");

        let color = "#ff7777";

        if (score >= 80) {
            color = "#57d9a3";
        } else if (score >= 50) {
            color = "#d9ab65";
        }

        ring.style.setProperty("--score", `${score}%`);

        ring.style.setProperty("--ring-color", color);

        document.getElementById("score-value").textContent =
            `${score}%`;

        document.getElementById("security-level").textContent =
            assessment.security_level;

        document.getElementById("security-level").style.color =
            color;

        const protectedCount = fields.filter(
            field => assessment[field]
        ).length;

        document.getElementById("score-description").textContent =
            `${protectedCount} of 6 recommended security practices followed.`;

        fields.forEach(field => {

            form.elements[field].checked =
                assessment[field];

        });

        const recommendations = document.getElementById(
            "recommendations"
        );

        recommendations.replaceChildren();

        if (data.recommendations.length === 0) {

            const item = document.createElement("div");

            item.className = "recommendation";

            const title = document.createElement("h4");

            title.textContent = "Excellent Security Habits";

            const advice = document.createElement("p");

            advice.textContent =
                "Maintain these habits and regularly review your digital security.";

            item.append(title, advice);

            recommendations.appendChild(item);

        } else {

            data.recommendations.forEach(rec => {

                const item = document.createElement("div");

                item.className = "recommendation";

                const title = document.createElement("h4");

                title.textContent = rec.title;

                const advice = document.createElement("p");

                advice.textContent = rec.advice;

                item.append(title, advice);

                recommendations.appendChild(item);

            });

        }

        document.getElementById("assessment-date").textContent =
            "LAST ASSESSMENT: " +
            new Date(assessment.created_at).toLocaleString();

    }


    async function loadAssessment() {

        submitButton.disabled = true;

        try {

            const response = await fetch(apiUrl, {

                method: "GET",

                credentials: "same-origin",

                headers: {
                    "Accept": "application/json"
                }

            });

            if (!response.ok) {
                throw new Error("Unable to load assessment.");
            }

            const data = await response.json();

            displayResult(data);

        } catch (error) {

            message.textContent =
                "Previous assessment could not be loaded.";

        } finally {

            submitButton.disabled = false;

        }

    }


    form.addEventListener("submit", async event => {

        event.preventDefault();

        submitButton.disabled = true;

        message.textContent = "Analyzing security habits...";

        const payload = {};

        fields.forEach(field => {

            payload[field] = form.elements[field].checked;

        });

        try {

            const response = await fetch(apiUrl, {

                method: "POST",

                credentials: "same-origin",

                headers: {

                    "Content-Type": "application/json",

                    "Accept": "application/json",

                    "X-CSRFToken": csrfToken

                },

                body: JSON.stringify(payload)

            });

            if (!response.ok) {
                throw new Error("Assessment failed.");
            }

            const data = await response.json();

            displayResult(data);

            message.textContent =
                "Security assessment successfully saved.";

            if (window.innerWidth <= 850) {

                document.querySelector(".result-panel")
                    .scrollIntoView({
                        behavior: window.matchMedia(
                            "(prefers-reduced-motion: reduce)"
                        ).matches ? "auto" : "smooth"
                    });

            }

        } catch (error) {

            message.textContent =
                "Unable to save assessment. Please try again.";

        } finally {

            submitButton.disabled = false;

        }

    });

    loadAssessment();

});