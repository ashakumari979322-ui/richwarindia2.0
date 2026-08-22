const micButton =
    document.getElementById("micButton");

const sendButton =
    document.getElementById("sendButton");

const commandInput =
    document.getElementById("commandInput");

const responseBox =
    document.getElementById("response");

const statusBox =
    document.getElementById("status");

const jarvis =
    document.querySelector(".jarvis");


/* =========================
   JARVIS VOICE
========================= */

function speak(text) {

    if (!("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const voice =
        new SpeechSynthesisUtterance(text);

    voice.rate = 0.9;

    voice.pitch = 0.75;

    voice.volume = 1;

    window.speechSynthesis.speak(voice);
}


/* =========================
   SEND COMMAND TO PYTHON
========================= */

async function sendCommand(command) {

    command = command.trim();

    if (!command) {
        return;
    }

    statusBox.innerText =
        "PROCESSING...";

    responseBox.innerText =
        "Analyzing command...";


    try {

        const result =
            await fetch("/command", {

                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({
                    command: command
                })

            });


        const data =
            await result.json();


        responseBox.innerText =
            data.response;

        statusBox.innerText =
            "JARVIS ONLINE";


        /* Voice response */

        speak(data.response);


    } catch (error) {

        statusBox.innerText =
            "CONNECTION ERROR";

        responseBox.innerText =
            "Python backend is not connected.";

    }

}


/* =========================
   SEND BUTTON
========================= */

sendButton.addEventListener(
    "click",
    function () {

        const command =
            commandInput.value;

        commandInput.value = "";

        sendCommand(command);

    }
);


/* =========================
   ENTER KEY
========================= */

commandInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            const command =
                commandInput.value;

            commandInput.value = "";

            sendCommand(command);

        }

    }
);


/* =========================
   VOICE RECOGNITION
========================= */

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


if (SpeechRecognition) {

    const recognition =
        new SpeechRecognition();


    recognition.lang = "en-IN";

    recognition.continuous = false;

    recognition.interimResults = false;


    micButton.addEventListener(
        "click",
        function () {

            try {

                recognition.start();

                jarvis.classList.add(
                    "listening"
                );

                statusBox.innerText =
                    "LISTENING...";

            } catch (error) {

                console.log(error);

            }

        }
    );


    recognition.onresult =
        function (event) {

            const text =
                event.results[0][0]
                    .transcript;


            commandInput.value = text;

            sendCommand(text);

        };


    recognition.onend =
        function () {

            jarvis.classList.remove(
                "listening"
            );

            if (
                statusBox.innerText ===
                "LISTENING..."
            ) {

                statusBox.innerText =
                    "JARVIS ONLINE";

            }

        };


    recognition.onerror =
        function () {

            jarvis.classList.remove(
                "listening"
            );

            statusBox.innerText =
                "MIC ERROR";

            responseBox.innerText =
                "I could not hear you. Please try again.";

        };

} else {

    micButton.addEventListener(
        "click",
        function () {

            responseBox.innerText =
                "Voice recognition is not supported in this browser. Please use Chrome.";

        }
    );

}