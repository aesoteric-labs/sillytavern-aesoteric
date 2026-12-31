/**
 * Aesoteric Custom Provider extension for SillyTavern (Custom Providers API v1).
 *
 * Registers Aesoteric (https://api.aesoteric.ai/v1) in SillyTavern's Chat Completion
 * "Custom Providers" dropdown with live model discovery and bearer-token authentication.
 */

export const AESOTERIC_PROVIDER_ID = 'aesoteric';

export const AESOTERIC_PROVIDER_DEFINITION = Object.freeze({
    label: 'Aesoteric',
    defaults: Object.freeze({
        custom_url: 'https://api.aesoteric.ai/v1',
        custom_model: 'DeepSeek-V4.1-Flash-1214-aeso',
        custom_include_headers: 'X-Title: sillytavern-aesoteric',
        custom_exclude_body: '- top_k\n- logit_bias\n- n\n- logprobs\n- top_logprobs',
    }),
    models: Object.freeze({
        mode: 'discover',
        suggestions: Object.freeze([
            Object.freeze({
                id: 'DeepSeek-V4.1-Flash-1214-aeso',
                label: 'DeepSeek-V4.1-Flash-1214-aeso (1M, Uncensored)',
            }),
        ]),
    }),
    auth: Object.freeze({
        mode: 'bearer',
        required: true,
    }),
    controls: Object.freeze({
        hide: Object.freeze([
            'web_search',
            'n',
            'top_k',
            'logit_bias',
            'verbosity',
            'request_images',
        ]),
    }),
    documentationUrl: 'https://docs.aesoteric.ai/sillytavern',
    supportUrl: 'https://app.aesoteric.ai/keys',
    note: 'Uncensored 1M-context DeepSeek-V4.1-Flash with zero data retention. Get an API key at app.aesoteric.ai/keys.',
});

let registrationHandle = null;

export function onActivate() {
    if (registrationHandle) {
        return;
    }

    const customProviders = typeof SillyTavern !== 'undefined'
        ? SillyTavern.getContext?.()?.customProviders
        : undefined;

    if (!customProviders) {
        console.warn(
            '[Aesoteric] SillyTavern Custom Providers API is unavailable. '
            + 'Update SillyTavern (PR #6101+) or use Chat Completion -> Custom (OpenAI-compatible) '
            + 'with endpoint https://api.aesoteric.ai/v1.',
        );
        return;
    }

    if (customProviders.apiVersion !== 1) {
        console.warn(`[Aesoteric] Unsupported SillyTavern Custom Providers API version: ${customProviders.apiVersion}`);
        return;
    }

    registrationHandle = customProviders.register(AESOTERIC_PROVIDER_ID, AESOTERIC_PROVIDER_DEFINITION);
}

export function onDisable() {
    if (!registrationHandle) {
        return;
    }
    registrationHandle.unregister();
    registrationHandle = null;
}
