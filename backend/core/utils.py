from gtts import gTTS
import uuid
import os

def generate_audio(text):
    filename = f"audio_{uuid.uuid4().hex}.mp3"
    filepath = os.path.join("media", filename)

    # Generate calm Krishna-style voice
    tts = gTTS(
        text=text,
        lang='en',
        slow=True
    )

    tts.save(filepath)

    return f"/media/{filename}"