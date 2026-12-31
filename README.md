# Aesoteric for SillyTavern

Official [SillyTavern](https://github.com/SillyTavern/SillyTavern) Custom Provider extension for [Aesoteric](https://aesoteric.ai) — serving uncensored, 1M-context `DeepSeek-V4.1-Flash-1214-aeso` with zero data retention over an OpenAI-compatible API.

## Install

1. Open SillyTavern.
2. Go to **Extensions** → **Install Extension**.
3. Paste the repository URL:
   ```
   https://github.com/aesoteric-labs/sillytavern-aesoteric
   ```
4. Click **Install**.

## Usage

1. Create an API key at [app.aesoteric.ai/keys](https://app.aesoteric.ai/keys).
2. Open **API Connections** (plug icon) → select **Chat Completion**.
3. Under **Chat Completion Source** → **Custom Providers**, choose **Aesoteric**.
4. Enter or select your Aesoteric API key and click **Connect**.
5. Pick `DeepSeek-V4.1-Flash-1214-aeso` (or any live model fetched from `https://api.aesoteric.ai/v1/models`).

## Requirements & Compatibility

- Uses SillyTavern's native Custom Providers Extension API v1 (`SillyTavern.getContext().customProviders`, added in `SillyTavern/SillyTavern#6101`, available on SillyTavern `staging` and upcoming `release` builds).
- On older SillyTavern versions without `customProviders`, you can still connect manually: choose **Chat Completion** → **Custom (OpenAI-compatible)**, set **Custom Endpoint (Base URL)** to `https://api.aesoteric.ai/v1`, paste your API key, and click **Connect**.

## Privacy & Security

- This extension registers a declarative provider definition only. It never reads, stores, or transmits your API key — SillyTavern's built-in secret vault binds and sends your key directly to `https://api.aesoteric.ai/v1`.
- Aesoteric operates with zero data retention (`zero_data_retention: true`).
- Sends a static `X-Title: sillytavern-aesoteric` header on requests to `api.aesoteric.ai` for aggregate client-compatibility metrics; no identifiers or telemetry are sent.
- Setup guide, pricing, and API documentation: [docs.aesoteric.ai/sillytavern](https://docs.aesoteric.ai/sillytavern) | [app.aesoteric.ai/models](https://app.aesoteric.ai/models) | [app.aesoteric.ai/keys](https://app.aesoteric.ai/keys).

## License

MIT
