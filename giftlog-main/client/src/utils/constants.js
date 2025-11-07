// Category options
export const CATEGORIES = {
  AGE: ['Kids', 'Teens', 'Adults', 'Seniors'],
  GENDER: ['Male', 'Female', 'Non-binary'],
  RELATIONSHIP: ['Friends', 'Parents', 'Partner', 'Colleagues'],
  OCCASION: ['Birthday', 'Anniversary', 'Valentine', 'Festival'],
};

// User roles
export const USER_ROLES = {
  USER: 'User',
  ARTIST: 'Artist',
  ADMIN: 'Admin',
};

// Image constraints
export const IMAGE_CONSTRAINTS = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_COUNT: 5,
  ACCEPTED_FORMATS: ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'],
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
};

// API endpoints
export const API_ENDPOINTS = {
  AUTH: '/auth',
  GIFTS: '/gifts',
  USERS: '/users',
  ARTIST: '/artist',
  ADMIN: '/admin',
  ANALYTICS: '/analytics',
};

// Status
export const STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

export default {
  CATEGORIES,
  USER_ROLES,
  IMAGE_CONSTRAINTS,
  PAGINATION,
  API_ENDPOINTS,
  STATUS,
};
