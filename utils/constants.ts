export const API_ENDPOINTS = {
  REMOVE_BACKGROUND: '/api/remove-background',
  BATCH_PROCESS: '/api/batch-process',
  CREDITS: '/api/credits',
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
  },
  STRIPE: {
    CREATE_CHECKOUT: '/api/stripe/create-checkout-session',
    SUBSCRIPTION_STATUS: '/api/stripe/subscription-status',
    CANCEL_SUBSCRIPTION: '/api/stripe/cancel-subscription',
  },
}

export const IMAGE_CONFIG = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ACCEPTED_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  OUTPUT_FORMATS: ['png', 'jpg', 'webp'],
  COMPRESSION_QUALITY: 0.9,
  MAX_DIMENSION: 2048,
}

export const CREDIT_COSTS = {
  BACKGROUND_REMOVAL: 1,
  BATCH_PROCESSING: 0.5,
  EFFECTS: 0.5,
  HD_OUTPUT: 2,
  ULTRA_HD_OUTPUT: 5,
}

export const STORAGE_KEYS = {
  THEME: 'theme',
  LANGUAGE: 'language',
  AUTH_TOKEN: 'auth_token',
  USER_SETTINGS: 'user_settings',
  PROCESSING_HISTORY: 'processing_history',
  FAVORITE_TEMPLATES: 'favorite_templates',
}

export const SHORTCUT_KEYS = {
  UPLOAD: { key: 'u', ctrl: true },
  PROCESS: { key: 'p', ctrl: true },
  DOWNLOAD: { key: 'd', ctrl: true },
  UNDO: { key: 'z', ctrl: true },
  REDO: { key: 'y', ctrl: true },
  HELP: { key: '?' },
  CLOSE: { key: 'escape' },
}
Missing Store Files