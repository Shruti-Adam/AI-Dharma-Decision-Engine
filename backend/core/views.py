from rest_framework.decorators import api_view
from rest_framework.response import Response
from .ai_engine import generate_response
from .utils import generate_audio
import json
import re

@api_view(['POST'])
def ask_question(request):
    question = request.data.get("question")

    try:
        raw = generate_response(question)

        match = re.search(r'\{.*\}', raw, re.DOTALL)

        if not match:
            return Response({"error": "Invalid AI response"}, status=500)

        data = json.loads(match.group())

        # 🔥 FULL KRISHNA GUIDANCE AUDIO
        audio_text = f"""
My dear child...

{data.get("reflection", "")}

Listen deeply...

{data.get("explanation", "")}

Understand this truth...

{data.get("meaning", "")}

In your life...

{data.get("example", "")}

Now reflect...

{data.get("decision_analysis", "")}

My guidance to you...

{data.get("final_decision", "")}

Remain calm. Act with wisdom. I am with you.
"""

        full_text = f"""
Reflection: {data.get('reflection')}
Explanation: {data.get('explanation')}
Meaning: {data.get('meaning')}
Example: {data.get('example')}
Decision: {data.get('final_decision')}
"""

        audio_url = generate_audio(full_text)
        data["audio_url"] = "http://127.0.0.1:8000" + audio_url

        return Response(data)

    except Exception as e:
        return Response({"error": str(e)}, status=500)