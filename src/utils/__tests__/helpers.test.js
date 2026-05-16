import { validateEmail, validatePassword, validatePhone, formatPrice } from '../src/utils/helpers';

describe('Helper Functions', () => {
  describe('validateEmail', () => {
    it('should validate correct email', () => {
      expect(validateEmail('test@example.com')).toBe(true);
    });

    it('should reject invalid email', () => {
      expect(validateEmail('invalid')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('should validate password with minimum 8 characters', () => {
      expect(validatePassword('password123')).toBe(true);
    });

    it('should reject short password', () => {
      expect(validatePassword('pass')).toBe(false);
      expect(validatePassword('')).toBe(false);
    });
  });

  describe('validatePhone', () => {
    it('should validate phone number', () => {
      expect(validatePhone('+1 (555) 123-4567')).toBe(true);
      expect(validatePhone('5551234567')).toBe(true);
    });

    it('should reject invalid phone', () => {
      expect(validatePhone('123')).toBe(false);
      expect(validatePhone('abc')).toBe(false);
    });
  });

  describe('formatPrice', () => {
    it('should format price correctly', () => {
      expect(formatPrice(35)).toBe('$35.00');
      expect(formatPrice(100.5)).toBe('$100.50');
    });
  });
});
