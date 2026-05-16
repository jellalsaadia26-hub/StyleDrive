export const APP_CONSTANTS = {
  // Service Types
  SERVICE_TYPES: {
    HAIRCUT: 'haircut',
    BEARD_TRIM: 'beard',
    SHAVE: 'shave',
    COMBO: 'combo',
  },

  // Trip Status
  TRIP_STATUS: {
    PENDING: 'pending',
    ACCEPTED: 'accepted',
    ARRIVING: 'arriving',
    ARRIVED: 'arrived',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
  },

  // Request Status
  REQUEST_STATUS: {
    OPEN: 'open',
    ASSIGNED: 'assigned',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
  },

  // Filter Types
  FILTERS: {
    ALL: 'all',
    NEARBY: 'nearby',
    TOP_RATED: 'top-rated',
    AFFORDABLE: 'affordable',
  },

  // Pricing
  PRICING: {
    MIN_PRICE: 20,
    MAX_PRICE: 200,
    STEP: 5,
  },

  // Timing
  SPLASH_DURATION: 3000, // 3 seconds
  DEBOUNCE_DELAY: 500,
  API_TIMEOUT: 10000, // 10 seconds

  // Pagination
  PAGE_SIZE: 10,

  // Rating
  MIN_RATING: 1,
  MAX_RATING: 5,

  // Error Messages
  ERRORS: {
    EMAIL_INVALID: 'Please enter a valid email address',
    PASSWORD_SHORT: 'Password must be at least 8 characters',
    PHONE_INVALID: 'Please enter a valid phone number',
    REQUIRED_FIELD: 'This field is required',
    NETWORK_ERROR: 'Network error. Please check your connection.',
    SERVER_ERROR: 'Server error. Please try again later.',
  },

  // Success Messages
  SUCCESS: {
    ACCOUNT_CREATED: 'Account created successfully',
    LOGIN_SUCCESSFUL: 'Login successful',
    REQUEST_SUBMITTED: 'Service request submitted',
    BID_ACCEPTED: 'Bid accepted',
    SERVICE_COMPLETED: 'Service completed',
  },
};

export default APP_CONSTANTS;
