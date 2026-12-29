// Official API list prices re-read on 23 December 2026.
// Every rate is a figure on the linked provider page. Do not fill a blank from memory.

const checked = "2026-12-23";
const checkedLabel = "23 December 2026";

const sources = {
  openaiPricing: {
    title: "OpenAI API pricing",
    url: "https://developers.openai.com/api/docs/pricing",
    publisher: "OpenAI",
  },
  openaiCache: {
    title: "OpenAI prompt caching",
    url: "https://developers.openai.com/api/docs/guides/prompt-caching",
    publisher: "OpenAI",
  },
  openaiBatch: {
    title: "OpenAI Batch API",
    url: "https://developers.openai.com/api/docs/guides/batch",
    publisher: "OpenAI",
  },
  openaiTokens: {
    title: "OpenAI tokenizer",
    url: "https://developers.openai.com/api/docs/tokenizer",
    publisher: "OpenAI",
  },
  anthropicPricing: {
    title: "Claude Platform pricing",
    url: "https://platform.claude.com/docs/en/about-claude/pricing",
    publisher: "Anthropic",
  },
  anthropicBatch: {
    title: "Claude batch processing",
    url: "https://platform.claude.com/docs/en/build-with-claude/batch-processing",
    publisher: "Anthropic",
  },
  geminiPricing: {
    title: "Gemini Developer API pricing",
    url: "https://ai.google.dev/gemini-api/docs/pricing",
    publisher: "Google",
  },
  geminiCache: {
    title: "Gemini context caching",
    url: "https://ai.google.dev/gemini-api/docs/caching",
    publisher: "Google",
  },
  geminiBatch: {
    title: "Gemini Batch API",
    url: "https://ai.google.dev/gemini-api/docs/batch-api",
    publisher: "Google",
  },
  geminiTokens: {
    title: "Understand and count tokens",
    url: "https://ai.google.dev/gemini-api/docs/tokens",
    publisher: "Google",
  },
};

function openaiModel( partial ) {
  return {
    provider: "openai",
    providerLabel: "OpenAI",
    batchMultiplier: 0.5,
    longContextInputThreshold: 272000,
    cacheWriteIsSeparate: true,
    cacheStoragePerMillionHour: 0,
    tokenizerNote:
      "OpenAI says that in English one token averages about four characters, and 100 tokens correspond to about 75 words.",
    source: sources.openaiPricing,
    extraSources: [sources.openaiCache, sources.openaiBatch, sources.openaiTokens],
    ...partial,
  };
}

function anthropicModel(partial) {
  return {
    provider: "anthropic",
    providerLabel: "Anthropic",
    batchMultiplier: 0.5,
    cacheWriteIsSeparate: true,
    cacheStoragePerMillionHour: 0,
    tokenizerNote:
      "Anthropic says Claude 4.7 and later models use a newer tokenizer that produces approximately 30% more tokens for the same text.",
    source: sources.anthropicPricing,
    extraSources: [sources.anthropicBatch],
    ...partial,
  };
}

function gemini4Model(partial) {
  return {
    provider: "google",
    providerLabel: "Google",
    batchMultiplier: 0.5,
    cacheWriteIsSeparate: false,
    cacheWriteShort: null,
    cacheWriteLong: null,
    cacheStoragePerMillionHour: 0,
    cacheMinTokens: 4096,
    tokenizerNote:
      "Google says that for Gemini models a token is equivalent to about 4 characters, and 100 tokens is equal to about 60-80 English words.",
    source: sources.geminiPricing,
    extraSources: [sources.geminiCache, sources.geminiBatch, sources.geminiTokens],
    cacheNote:
      "Gemini 4 models support implicit caching only. Cache writes have no surcharge on 23 December 2026. Google says paid cache writes of 1.25x base input start on 12 January 2027. Implicit cache storage has no fee.",
    ...partial,
  };
}

const models = [
  openaiModel({
    id: "gpt-6.3-astra",
    name: "GPT-6.3 Astra",
    input: 8,
    output: 40,
    cacheRead: 0.4,
    cacheWriteShort: 10,
    cacheWriteLong: 20,
    longInput: 16,
    longOutput: 60,
    longCacheRead: 0.8,
    longCacheWriteShort: 20,
    longCacheWriteLong: 40,
  }),
  openaiModel({
    id: "gpt-6.2-astra",
    name: "GPT-6.2 Astra",
    input: 8,
    output: 40,
    cacheRead: 0.4,
    cacheWriteShort: 10,
    cacheWriteLong: 20,
    longInput: 16,
    longOutput: 60,
    longCacheRead: 0.8,
    longCacheWriteShort: 20,
    longCacheWriteLong: 40,
  }),
  openaiModel({
    id: "gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    input: 2,
    output: 10,
    cacheRead: 0.1,
    cacheWriteShort: 2.5,
    cacheWriteLong: 5,
    longInput: 4,
    longOutput: 15,
    longCacheRead: 0.2,
    longCacheWriteShort: 5,
    longCacheWriteLong: 10,
  }),
  openaiModel({
    id: "gpt-6.1-terra",
    name: "GPT-6.1 Terra",
    input: 1,
    output: 5,
    cacheRead: 0.05,
    cacheWriteShort: 1.25,
    cacheWriteLong: 2.5,
    longInput: 2,
    longOutput: 7.5,
    longCacheRead: 0.1,
    longCacheWriteShort: 2.5,
    longCacheWriteLong: 5,
  }),
  openaiModel({
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    input: 0.1,
    output: 0.5,
    cacheRead: 0.01,
    cacheWriteShort: 0.125,
    cacheWriteLong: 0.25,
    longInput: 0.2,
    longOutput: 0.75,
    longCacheRead: 0.02,
    longCacheWriteShort: 0.25,
    longCacheWriteLong: 0.5,
  }),
  anthropicModel({
    id: "claude-fable-5-2",
    name: "Claude Fable 5.2",
    input: 8,
    output: 40,
    cacheRead: 0.2,
    cacheWriteShort: 10,
    cacheWriteLong: 16,
  }),
  anthropicModel({
    id: "claude-opus-5-6",
    name: "Claude Opus 5.6",
    input: 4,
    output: 20,
    cacheRead: 0.2,
    cacheWriteShort: 5,
    cacheWriteLong: 8,
  }),
  anthropicModel({
    id: "claude-sonnet-5-6",
    name: "Claude Sonnet 5.6",
    input: 2,
    output: 10,
    cacheRead: 0.1,
    cacheWriteShort: 2.5,
    cacheWriteLong: 4,
  }),
  anthropicModel({
    id: "claude-haiku-5-5",
    name: "Claude Haiku 5.5",
    input: 0.1,
    output: 0.5,
    cacheRead: 0.01,
    cacheWriteShort: 0.125,
    cacheWriteLong: 0.2,
    longContextInputThreshold: 100000,
    longInput: 0.5,
    longOutput: 2.5,
    longCacheRead: 0.05,
    longCacheWriteShort: 0.625,
    longCacheWriteLong: 1,
    longNote:
      "Haiku 5.5 uses higher rates when a request’s prompt is over 100,000 tokens, including cache reads and writes.",
  }),
  gemini4Model({
    id: "gemini-4-carbon",
    name: "Gemini 4 Carbon",
    input: 4,
    output: 20,
    cacheRead: 0.2,
  }),
  gemini4Model({
    id: "gemini-4-neon",
    name: "Gemini 4 Neon",
    input: 3,
    output: 15,
    cacheRead: 0.15,
  }),
  gemini4Model({
    id: "gemini-helium",
    name: "Gemini Helium",
    input: 1.5,
    output: 7.5,
    cacheRead: 0.075,
  }),
  gemini4Model({
    id: "gemini-4-hydrogen",
    name: "Gemini 4 Hydrogen",
    input: 1.5,
    output: 7.5,
    cacheRead: 0.075,
  }),
  {
    id: "gemini-3.8-flash",
    name: "Gemini 3.8 Flash",
    provider: "google",
    providerLabel: "Google",
    input: 0.75,
    output: 3.75,
    cacheRead: 0.075,
    cacheWriteIsSeparate: false,
    cacheWriteShort: null,
    cacheWriteLong: null,
    cacheStoragePerMillionHour: 0.5,
    batchMultiplier: 0.5,
    tokenizerNote:
      "Google says that for Gemini models a token is equivalent to about 4 characters, and 100 tokens is equal to about 60-80 English words.",
    source: sources.geminiPricing,
    extraSources: [sources.geminiCache, sources.geminiBatch, sources.geminiTokens],
    cacheNote:
      "Paid-tier rates through 31 December 2026. Google lists $1.50 input, $7.50 output, $0.15 cached input, and $1.00 per million tokens per hour of cache storage starting 1 January 2027.",
    promoUntil: "2026-12-31",
  },
  {
    id: "gemini-3.5-flash-lite",
    name: "Gemini 3.5 Flash-Lite",
    provider: "google",
    providerLabel: "Google",
    input: 0.3,
    output: 2.5,
    cacheRead: 0.03,
    cacheWriteIsSeparate: false,
    cacheWriteShort: null,
    cacheWriteLong: null,
    cacheStoragePerMillionHour: 1,
    batchMultiplier: 0.5,
    tokenizerNote:
      "Google says that for Gemini models a token is equivalent to about 4 characters, and 100 tokens is equal to about 60-80 English words.",
    source: sources.geminiPricing,
    extraSources: [sources.geminiCache, sources.geminiBatch, sources.geminiTokens],
    cacheNote:
      "Google lists a cache-read rate of $0.03 per million tokens and a storage price of $1.00 per million tokens per hour.",
  },
];

export default {
  checked,
  checkedLabel,
  sources,
  models,
  millionTokenNote:
    "A million-token figure below is the published short-context list price for 1 million uncached input tokens plus 1 million output tokens, with no cache and no batch discount. A single OpenAI request with more than 272,000 input tokens uses the long-context rates instead. Claude Haiku 5.5 uses its higher rates when a prompt is over 100,000 tokens.",
  batchNotes: {
    openai:
      "OpenAI’s Batch API is 50% of Standard rates, with up to 50,000 requests and a 200 MB input file per batch, and a 24-hour completion window.",
    anthropic:
      "Anthropic’s Message Batches API is 50% off input and output. A batch is limited to 100,000 requests or 256 MB, whichever comes first, and expires if processing does not finish within 24 hours. Fast mode is not available with batch.",
    google:
      "Google’s Batch API is 50% of the standard interactive cost. Inline batches must stay under 20 MB. A JSONL input file can be up to 2 GB. The target turnaround is 24 hours.",
  },
};
