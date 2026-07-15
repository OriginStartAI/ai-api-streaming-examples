# AI API Streaming Examples

Streaming examples for OpenAI-compatible chat completions with OriginStartAI.

Use this repo when your app needs visible token-by-token progress, lower perceived latency, or a better chat typing experience.

## Fast Path

1. Create an account:
   https://originstartai.com?utm_source=github&utm_medium=repo&utm_campaign=github_secondary_repos&utm_content=ai-api-streaming-examples
2. Get an API key from the console.
3. Copy `.env.example` to `.env`.
4. Set `ORIGINSTARTAI_API_KEY`, `ORIGINSTARTAI_BASE_URL`, and `ORIGINSTARTAI_MODEL`.
5. Run one of the streaming examples.

New user offer: recharge `$5` and get `$5` extra API credits.

## Curl

```bash
bash examples/curl/streaming.sh
```

## Python

```bash
pip install openai python-dotenv
python examples/python/streaming.py
```

## Node.js

```bash
npm install
npm run stream
```

## Related

- Node starter: https://github.com/OriginStartAI/openai-compatible-node-starter
- Python starter: https://github.com/OriginStartAI/openai-compatible-python-starter
- Dev.to guide: https://dev.to/originstartai/how-to-run-your-first-openai-compatible-api-call-with-curl-python-and-nodejs-2mgi

