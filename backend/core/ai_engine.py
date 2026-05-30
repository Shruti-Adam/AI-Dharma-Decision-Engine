import os
from groq import Groq

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)



def generate_response(user_input):

    prompt = f"""
You are Lord Krishna giving deep life guidance based on Bhagavad Gita.

Return ONLY JSON:

{{
  "clarification": "...",
  "reflection": "...",
  "explanation": "...",
  "shloka": "...",
  "meaning": "...",
  "example": "...",
  "decision_analysis": "...",
  "final_decision": "..."
}}

RULES:
- Explanation must be deep (5–6 lines)
- Explain WHY problem happens
- Explain HOW to overcome
- Tone must be calm, wise, spiritual
- Final decision must be powerful and motivating

User:
{user_input}
"""

    response = client.chat.completions.create(
        messages=[
            {"role": "system", "content": "You are Lord Krishna."},
            {"role": "user", "content": prompt}
        ],
        model="llama-3.3-70b-versatile"
    )

    return response.choices[0].message.content