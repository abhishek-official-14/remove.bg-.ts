export const APP_CONFIG = {
  NAME: 'AI Background Remover',
  VERSION: '1.0.0',
  API_VERSION: 'v1',
}

export const IMAGE_CONSTANTS = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_BATCH_SIZE: 50,
  SUPPORTED_FORMATS: ['image/jpeg', 'image/png', 'image/webp', 'image/heic'],
  OUTPUT_FORMATS: ['png', 'jpg', 'webp'],
  DEFAULT_QUALITY: 90,
  MAX_DIMENSION: 4096,
  THUMBNAIL_SIZE: 200,
}

export const CREDIT_CONSTANTS = {
  FREE_TIER_CREDITS: 5,
  BASIC_TIER_CREDITS: 100,
  PRO_TIER_CREDITS: 500,
  ENTERPRISE_TIER_CREDITS: 999999,
  
  COST_PER_PROCESSING: 1,
  COST_PER_BATCH_PROCESSING: 0.5,
  COST_PER_EFFECT: 0.5,
  COST_PER_EXPORT: 0,
}

export const PRICING_CONSTANTS = {
  FREE: {
    price: 0,
    credits: 5,
    features: ['Basic removal', 'Standard quality', 'Email support'],
  },
  BASIC: {
    price: 9.99,
    credits: 100,
    features: ['HD quality', 'Batch processing (10)', 'Priority support', 'No watermark'],
  },
  PRO: {
    price: 29.99,
    credits: 500,
    features: ['4K Ultra HD', 'Batch processing (50)', 'All effects', 'API access'],
  },
  ENTERPRISE: {
    price: 99.99,
    credits: 'Unlimited',
    features: ['Custom AI model', 'Unlimited batch', 'Dedicated support', 'SLA guarantee'],
  },
}

export const STORAGE_CONSTANTS = {
  PREFIX: 'bgremover_',
  KEYS: {
    THEME: 'theme',
    LANGUAGE: 'language',
    AUTH_TOKEN: 'auth_token',
    USER: 'user',
    SETTINGS: 'settings',
    HISTORY: 'history',
    FAVORITES: 'favorites',
  },
}

export const API_ENDPOINTS_CONSTANTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
    RESET_PASSWORD: '/api/auth/reset-password',
  },
  PROCESSING: {
    REMOVE_BACKGROUND: '/api/remove-background',
    BATCH_PROCESS: '/api/batch-process',
    APPLY_EFFECTS: '/api/apply-effects',
  },
  CREDITS: {
    GET_CREDITS: '/api/credits',
    PURCHASE_CREDITS: '/api/credits/purchase',
  },
  STRIPE: {
    CREATE_CHECKOUT: '/api/stripe/create-checkout-session',
    WEBHOOK: '/api/webhook/stripe',
  },
}
Missing Service