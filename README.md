# AI API Streaming Examples

<!-- originstart-community-credit:start -->
## Join the community · Claim $5 in GPT API credit

[<img src="assets/community-gpt-credit.png" alt="Join the OriginStart community and claim $5 in GPT API credit" width="320">](https://originstartai.com/community?utm_source=github&utm_medium=repo&utm_campaign=community_gpt_credit_20261205&utm_content=ai-api-streaming-examples_readme)

**[Join Discord or Telegram and claim your code](https://originstartai.com/community?utm_source=github&utm_medium=repo&utm_campaign=community_gpt_credit_20261205&utm_content=ai-api-streaming-examples_readme)** · [How claiming works](docs/community-gpt-api-credit.md)

Join one official community, request your personal code, then sign in to OriginStart and redeem it. One claim per OriginStart account across Discord and Telegram. The $5 API usage credit is valid for 30 days after redemption; it is not cash or a ChatGPT subscription.

Run the documented streaming example and handle stream completion and errors. Never expose your API key in browser code.
<!-- originstart-community-credit:end -->

Streaming examples for OpenAI-compatible chat completions with OriginStartAI.

Use this repo when your app needs visible token-by-token progress, lower perceived latency, or a better chat typing experience.

## Fast Path

1. Create an account:
   https://originstartai.com?utm_source=github&utm_medium=repo&utm_campaign=github_secondary_repos&utm_content=ai-api-streaming-examples
2. Get an API key from the console.
3. Copy `.env.example` to `.env`.
4. Set `ORIGINSTARTAI_API_KEY`, `ORIGINSTARTAI_BASE_URL`, and `ORIGINSTARTAI_MODEL`.
5. Run one of the streaming examples.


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
