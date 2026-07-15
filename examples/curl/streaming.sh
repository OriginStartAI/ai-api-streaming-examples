#!/usr/bin/env bash
set -euo pipefail

: "${ORIGINSTARTAI_API_KEY:?Set ORIGINSTARTAI_API_KEY}"
: "${ORIGINSTARTAI_BASE_URL:?Set ORIGINSTARTAI_BASE_URL}"
: "${ORIGINSTARTAI_MODEL:?Set ORIGINSTARTAI_MODEL}"

curl --no-buffer "$ORIGINSTARTAI_BASE_URL/chat/completions" \
  -H "Authorization: Bearer $ORIGINSTARTAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{
    \"model\": \"$ORIGINSTARTAI_MODEL\",
    \"stream\": true,
    \"messages\": [
      {\"role\": \"system\", \"content\": \"You are a concise API integration assistant.\"},
      {\"role\": \"user\", \"content\": \"Stream three short bullets about why streaming improves chat UX.\"}
    ]
  }"

