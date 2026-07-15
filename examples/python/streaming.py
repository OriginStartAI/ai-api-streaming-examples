import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

api_key = os.getenv("ORIGINSTARTAI_API_KEY")
base_url = os.getenv("ORIGINSTARTAI_BASE_URL")
model = os.getenv("ORIGINSTARTAI_MODEL")

if not api_key or not base_url or not model:
    raise RuntimeError("Set ORIGINSTARTAI_API_KEY, ORIGINSTARTAI_BASE_URL, and ORIGINSTARTAI_MODEL in .env")

client = OpenAI(api_key=api_key, base_url=base_url, timeout=30)

stream = client.chat.completions.create(
    model=model,
    stream=True,
    messages=[
        {"role": "system", "content": "You are a concise API integration assistant."},
        {"role": "user", "content": "Stream three short bullets about why streaming improves chat UX."},
    ],
)

for chunk in stream:
    delta = chunk.choices[0].delta.content
    if delta:
        print(delta, end="", flush=True)

print()

