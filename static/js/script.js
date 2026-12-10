document.addEventListener("DOMContentLoaded", () => {

    const typingText = document.getElementById("typing-text");

    if (!typingText) return;

    const messages = [

        "Initializing cyber defense network...",

        "Loading interactive training simulations...",

        "Digital safety assessment available...",

        "Cyber first aid protocols ready...",

        "Train. Protect. Respond.",

        "Your digital safety starts here."

    ];

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {

        typingText.textContent = "Train. Protect. Respond.";

        return;

    }

    let messageIndex = 0;

    let characterIndex = 0;

    let deleting = false;


    function typeMessage() {

        const currentMessage = messages[messageIndex];

        typingText.textContent = currentMessage.substring(
            0,
            characterIndex
        );

        let speed = deleting ? 25 : 45;

        if (!deleting) {

            if (characterIndex < currentMessage.length) {

                characterIndex++;

            } else {

                deleting = true;

                speed = 1800;

            }

        } else {

            if (characterIndex > 0) {

                characterIndex--;

            } else {

                deleting = false;

                messageIndex =
                    (messageIndex + 1) % messages.length;

                speed = 350;

            }

        }

        setTimeout(typeMessage, speed);

    }

    typeMessage();

});