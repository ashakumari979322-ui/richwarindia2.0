
from flask import Flask, render_template, request, jsonify
from datetime import datetime
from urllib.parse import quote_plus
import webbrowser

app = Flask(__name__)


def process_command(command):
    command = command.lower().strip()

    # Greeting
    if any(word in command for word in ["hello", "hi", "hey"]):
        return "Hello. JARVIS is online."

    # Time
    if "time" in command:
        current_time = datetime.now().strftime("%I:%M %p")
        return f"The current time is {current_time}."

    # Date
    if "date" in command:
        current_date = datetime.now().strftime("%d %B %Y")
        return f"Today is {current_date}."

    # Open YouTube
    if "open youtube" in command:
        webbrowser.open("https://www.youtube.com")
        return "Opening YouTube."

    # Open Google
    if "open google" in command:
        webbrowser.open("https://www.google.com")
        return "Opening Google."

    # Google Search
    if command.startswith("search "):
        search_text = command.replace("search ", "", 1).strip()

        if search_text:
            url = "https://www.google.com/search?q=" + quote_plus(search_text)
            webbrowser.open(url)
            return f"Searching Google for {search_text}."

    # JARVIS status
    if "status" in command:
        return "All systems are online. JARVIS is ready."

    # Who are you
    if "who are you" in command:
        return "I am JARVIS, your personal AI assistant."

    return (
        "I heard you, but I don't know that command yet. "
        "Try saying open YouTube, open Google, search HTML, time, or date."
    )


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/command", methods=["POST"])
def command():
    data = request.get_json()

    user_command = data.get("command", "")

    response = process_command(user_command)

    return jsonify({
        "success": True,
        "response": response
    })


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )