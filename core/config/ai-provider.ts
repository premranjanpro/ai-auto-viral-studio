/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║         AI PROVIDER ABSTRACTION SERVICE                      ║
 * ║                                                              ║
 * ║  ONE KEY. ONE PROVIDER. ALL FEATURES.                        ║
 * ║                                                              ║
 * ║  Supported Providers:                                        ║
 * ║  ─────────────────────────────────────────────────────────  ║
 * ║  FREE / Open Source:                                         ║
 * ║    • groq         → GroqCloud (FREE tier, ultra-fast)        ║
 * ║    • openrouter   → OpenRouter (FREE models available)       ║
 * ║    • mistral      → Mistral AI (FREE experimental tier)      ║
 * ║    • ollama       → Ollama (100% FREE, runs locally)         ║
 * ║    • cohere       → Cohere (FREE tier)                       ║
 * ║                                                              ║
 * ║  Paid / Premium:                                             ║
 * ║    • openai       → OpenAI (GPT-4o, GPT-4.1)                ║
 * ║    • anthropic    → Anthropic (Claude 3.5/3.7)              ║
 * ║    • google       → Google (Gemini 1.5/2.0)                 ║
 * ║    • together     → Together AI (Open source models)         ║
 * ║                                                              ║
 * ║  To switch: change AI_PROVIDER + AI_API_KEY in .env         ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

import axios, { AxiosInstance } from 'axios';

// ─── Provider Definitions ────────────────────────────────────────

export type AIProviderName =
  | 'openai'      // Paid — GPT-4o
  | 'anthropic'   // Paid — Claude 3.5
  | 'google'      // Paid/Free — Gemini
  | 'groq'        // FREE — Llama 3.1, Mixtral
  | 'openrouter'  // FREE models available — unified API
  | 'mistral'     // FREE tier — Mistral models
  | 'ollama'      // 100% FREE — local models
  | 'together'    // Paid — open source models
  | 'cohere';     // FREE tier — Command models

export interface ProviderConfig {
  name: AIProviderName;
  displayName: string;
  website: string;
  isFree: boolean;
  isOpenSource: boolean;
  isLocal: boolean;
  freeNote: string;
  defaultModel: string;
  models: string[];
  baseUrl: string;
  authHeader: (apiKey: string) => Record<string, string>;
  buildBody: (model: string, prompt: string, systemPrompt?: string) => Record<string, unknown>;
  extractContent: (response: unknown) => string;
  signupUrl: string;
  badge: string;  // emoji badge
}

// ─── Provider Registry ──────────────────────────────────────────

export const PROVIDERS: Record<AIProviderName, ProviderConfig> = {

  openai: {
    name: 'openai',
    displayName: 'OpenAI',
    website: 'platform.openai.com',
    isFree: false,
    isOpenSource: false,
    isLocal: false,
    freeNote: 'Paid — ~$0.01/1K tokens',
    defaultModel: 'gpt-4o-mini',
    models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'gpt-3.5-turbo'],
    baseUrl: 'https://api.openai.com/v1',
    authHeader: (k) => ({ Authorization: `Bearer ${k}` }),
    buildBody: (model, prompt, sys) => ({
      model,
      messages: [
        ...(sys ? [{ role: 'system', content: sys }] : []),
        { role: 'user', content: prompt },
      ],
      max_tokens: 2000,
    }),
    extractContent: (r: any) => r.choices[0].message.content,
    signupUrl: 'https://platform.openai.com/signup',
    badge: '🟡',
  },

  anthropic: {
    name: 'anthropic',
    displayName: 'Anthropic (Claude)',
    website: 'console.anthropic.com',
    isFree: false,
    isOpenSource: false,
    isLocal: false,
    freeNote: 'Paid — best quality for scripts',
    defaultModel: 'claude-3-5-haiku-20241022',
    models: ['claude-opus-4-5', 'claude-sonnet-4-5', 'claude-3-5-haiku-20241022'],
    baseUrl: 'https://api.anthropic.com/v1',
    authHeader: (k) => ({ 'x-api-key': k, 'anthropic-version': '2023-06-01' }),
    buildBody: (model, prompt, sys) => ({
      model,
      max_tokens: 2000,
      system: sys || 'You are an expert viral content creator.',
      messages: [{ role: 'user', content: prompt }],
    }),
    extractContent: (r: any) => r.content[0].text,
    signupUrl: 'https://console.anthropic.com',
    badge: '🟠',
  },

  google: {
    name: 'google',
    displayName: 'Google (Gemini)',
    website: 'ai.google.dev',
    isFree: true,
    isOpenSource: false,
    isLocal: false,
    freeNote: 'FREE tier available — Gemini Flash',
    defaultModel: 'gemini-1.5-flash',
    models: ['gemini-2.0-flash', 'gemini-1.5-flash', 'gemini-1.5-pro'],
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    authHeader: () => ({ 'Content-Type': 'application/json' }),
    buildBody: (model, prompt, sys) => ({
      contents: [{ parts: [{ text: (sys ? sys + '\n\n' : '') + prompt }] }],
      generationConfig: { maxOutputTokens: 2000 },
    }),
    extractContent: (r: any) => r.candidates[0].content.parts[0].text,
    signupUrl: 'https://aistudio.google.com/app/apikey',
    badge: '🔵',
  },

  groq: {
    name: 'groq',
    displayName: 'Groq',
    website: 'console.groq.com',
    isFree: true,
    isOpenSource: true,
    isLocal: false,
    freeNote: '✅ FREE — No credit card needed!',
    defaultModel: 'llama-3.3-70b-versatile',
    models: ['llama-3.3-70b-versatile', 'llama3-8b-8192', 'mixtral-8x7b-32768', 'gemma2-9b-it'],
    baseUrl: 'https://api.groq.com/openai/v1',
    authHeader: (k) => ({ Authorization: `Bearer ${k}` }),
    buildBody: (model, prompt, sys) => ({
      model,
      messages: [
        ...(sys ? [{ role: 'system', content: sys }] : []),
        { role: 'user', content: prompt },
      ],
      max_tokens: 2000,
    }),
    extractContent: (r: any) => r.choices[0].message.content,
    signupUrl: 'https://console.groq.com',
    badge: '🟢',
  },

  openrouter: {
    name: 'openrouter',
    displayName: 'OpenRouter',
    website: 'openrouter.ai',
    isFree: true,
    isOpenSource: true,
    isLocal: false,
    freeNote: '✅ FREE models available — huge model catalog',
    defaultModel: 'meta-llama/llama-3.1-8b-instruct:free',
    models: [
      'meta-llama/llama-3.1-8b-instruct:free',
      'mistralai/mistral-7b-instruct:free',
      'google/gemma-2-9b-it:free',
      'microsoft/phi-3-mini-128k-instruct:free',
      'qwen/qwen-2-7b-instruct:free',
    ],
    baseUrl: 'https://openrouter.ai/api/v1',
    authHeader: (k) => ({
      Authorization: `Bearer ${k}`,
      'HTTP-Referer': 'https://autoviral.studio',
      'X-Title': 'AI AutoViral Studio',
    }),
    buildBody: (model, prompt, sys) => ({
      model,
      messages: [
        ...(sys ? [{ role: 'system', content: sys }] : []),
        { role: 'user', content: prompt },
      ],
    }),
    extractContent: (r: any) => r.choices[0].message.content,
    signupUrl: 'https://openrouter.ai/keys',
    badge: '🟢',
  },

  mistral: {
    name: 'mistral',
    displayName: 'Mistral AI',
    website: 'console.mistral.ai',
    isFree: true,
    isOpenSource: true,
    isLocal: false,
    freeNote: '✅ FREE experimental tier — no card needed',
    defaultModel: 'mistral-small-latest',
    models: ['mistral-large-latest', 'mistral-small-latest', 'open-mixtral-8x22b', 'open-mistral-7b'],
    baseUrl: 'https://api.mistral.ai/v1',
    authHeader: (k) => ({ Authorization: `Bearer ${k}` }),
    buildBody: (model, prompt, sys) => ({
      model,
      messages: [
        ...(sys ? [{ role: 'system', content: sys }] : []),
        { role: 'user', content: prompt },
      ],
      max_tokens: 2000,
    }),
    extractContent: (r: any) => r.choices[0].message.content,
    signupUrl: 'https://console.mistral.ai',
    badge: '🟢',
  },

  ollama: {
    name: 'ollama',
    displayName: 'Ollama (Local)',
    website: 'ollama.com',
    isFree: true,
    isOpenSource: true,
    isLocal: true,
    freeNote: '✅ 100% FREE — runs on your computer (GPU/CPU)',
    defaultModel: 'llama3.2',
    models: ['llama3.2', 'llama3.1', 'mistral', 'phi3', 'gemma2', 'qwen2.5', 'deepseek-r1'],
    baseUrl: 'http://localhost:11434/v1',
    authHeader: () => ({}),                // No auth needed for local
    buildBody: (model, prompt, sys) => ({
      model,
      messages: [
        ...(sys ? [{ role: 'system', content: sys }] : []),
        { role: 'user', content: prompt },
      ],
      stream: false,
    }),
    extractContent: (r: any) => r.choices[0].message.content,
    signupUrl: 'https://ollama.com/download',
    badge: '🟢',
  },

  together: {
    name: 'together',
    displayName: 'Together AI',
    website: 'api.together.xyz',
    isFree: false,
    isOpenSource: true,
    isLocal: false,
    freeNote: 'Paid — open source models, good pricing',
    defaultModel: 'meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo',
    models: [
      'meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo',
      'mistralai/Mixtral-8x22B-Instruct-v0.1',
      'Qwen/Qwen2-72B-Instruct',
    ],
    baseUrl: 'https://api.together.xyz/v1',
    authHeader: (k) => ({ Authorization: `Bearer ${k}` }),
    buildBody: (model, prompt, sys) => ({
      model,
      messages: [
        ...(sys ? [{ role: 'system', content: sys }] : []),
        { role: 'user', content: prompt },
      ],
      max_tokens: 2000,
    }),
    extractContent: (r: any) => r.choices[0].message.content,
    signupUrl: 'https://api.together.xyz',
    badge: '🟡',
  },

  cohere: {
    name: 'cohere',
    displayName: 'Cohere',
    website: 'dashboard.cohere.com',
    isFree: true,
    isOpenSource: false,
    isLocal: false,
    freeNote: '✅ FREE trial tier available',
    defaultModel: 'command-r-plus',
    models: ['command-r-plus', 'command-r', 'command'],
    baseUrl: 'https://api.cohere.com/v1',
    authHeader: (k) => ({ Authorization: `Bearer ${k}` }),
    buildBody: (model, prompt, sys) => ({
      model,
      message: prompt,
      ...(sys ? { preamble: sys } : {}),
      max_tokens: 2000,
    }),
    extractContent: (r: any) => r.text,
    signupUrl: 'https://dashboard.cohere.com/api-keys',
    badge: '🔵',
  },
};

// ─── Universal AI Service ────────────────────────────────────────

export class AIProviderService {
  private provider: ProviderConfig;
  private apiKey: string;
  private model: string;
  private http: AxiosInstance;

  constructor() {
    const providerName = (process.env.AI_PROVIDER || 'groq') as AIProviderName;
    const apiKey       = process.env.AI_API_KEY || '';
    const modelOverride = process.env.AI_MODEL;

    this.provider = PROVIDERS[providerName];
    if (!this.provider) {
      throw new Error(`Unknown AI_PROVIDER: "${providerName}". Valid: ${Object.keys(PROVIDERS).join(', ')}`);
    }

    this.apiKey = apiKey;
    this.model  = modelOverride || this.provider.defaultModel;

    // Resolve Ollama base URL from env if overridden
    let baseUrl = this.provider.baseUrl;
    if (providerName === 'ollama' && process.env.OLLAMA_BASE_URL) {
      baseUrl = `${process.env.OLLAMA_BASE_URL}/v1`;
    }

    // Build Gemini URL with key param
    if (providerName === 'google') {
      baseUrl = `${this.provider.baseUrl}/models/${this.model}:generateContent?key=${apiKey}`;
    }

    this.http = axios.create({
      baseURL: baseUrl,
      headers: {
        'Content-Type': 'application/json',
        ...this.provider.authHeader(apiKey),
      },
      timeout: 60000,
    });

    console.log(`[AI] Provider: ${this.provider.displayName} | Model: ${this.model}`);
  }

  /**
   * Send a prompt and get a text response.
   * Works identically regardless of which provider is configured.
   */
  async complete(prompt: string, systemPrompt?: string): Promise<string> {
    try {
      let response: any;

      if (this.provider.name === 'google') {
        // Gemini uses a different URL structure
        response = await this.http.post('', this.provider.buildBody(this.model, prompt, systemPrompt));
      } else {
        const endpoint = this.provider.name === 'cohere' ? '/generate' : '/chat/completions';
        response = await this.http.post(endpoint, this.provider.buildBody(this.model, prompt, systemPrompt));
      }

      return this.provider.extractContent(response.data);
    } catch (err: any) {
      const detail = err.response?.data?.error?.message || err.message;
      throw new Error(`[AI:${this.provider.name}] ${detail}`);
    }
  }

  /** Get current provider info */
  getInfo() {
    return {
      provider: this.provider.displayName,
      model: this.model,
      isFree: this.provider.isFree,
      isLocal: this.provider.isLocal,
    };
  }
}

// Singleton — reused across all modules
export const aiService = new AIProviderService();
