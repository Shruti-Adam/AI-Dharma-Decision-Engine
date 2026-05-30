def detect_emotion(text):
    text = text.lower()

    if "fear" in text or "afraid" in text:
        return "fear"
    elif "confused" in text:
        return "confusion"
    elif "stress" in text or "pressure" in text:
        return "stress"
    elif "sad" in text:
        return "sad"
    else:
        return "neutral"