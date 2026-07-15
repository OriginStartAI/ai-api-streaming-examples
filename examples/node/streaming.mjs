import 'dotenv/config'
import OpenAI from 'openai'

const apiKey = process.env.ORIGINSTARTAI_API_KEY
const baseURL = process.env.ORIGINSTARTAI_BASE_URL
const model = process.env.ORIGINSTARTAI_MODEL

if (!apiKey || !baseURL || !model) {
  throw new Error('Set ORIGINSTARTAI_API_KEY, ORIGINSTARTAI_BASE_URL, and ORIGINSTARTAI_MODEL in .env')
}

const client = new OpenAI({
  apiKey,
  baseURL,
  timeout: 30_000,
})

const stream = await client.chat.completions.create({
  model,
  stream: true,
  messages: [
    {
      role: 'system',
      content: 'You are a concise API integration assistant.',
    },
    {
      role: 'user',
      content: 'Stream three short bullets about why streaming improves chat UX.',
    },
  ],
})

for await (const chunk of stream) {
  const delta = chunk.choices[0]?.delta?.content
  if (delta) {
    process.stdout.write(delta)
  }
}

process.stdout.write('\n')

