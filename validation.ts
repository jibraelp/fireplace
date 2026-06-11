import {
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  BIO_MAX_LENGTH,
} from '../config/constants';

export function validateUsername(username: string): string | null {
  const trimmed = username.trim();
  if (trimmed.length < USERNAME_MIN_LENGTH) {
    return `use at least ${USERNAME_MIN_LENGTH} characters.`;
  }
  if (trimmed.length > USERNAME_MAX_LENGTH) {
    return `use at most ${USERNAME_MAX_LENGTH} characters.`;
  }
  if (!/^[a-zA-Z0-9_]+$/.test(trimmed)) {
    return 'use letters, numbers, and underscores only.';
  }
  return null;
}

export function validateBio(bio: string): string | null {
  if (bio.length > BIO_MAX_LENGTH) {
    return `bio must be ${BIO_MAX_LENGTH} characters or less.`;
  }
  return null;
}

export function validatePassword(password: string): string | null {
  if (password.length < 6) {
    return 'use at least 6 characters.';
  }
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
    return 'include at least one letter and one number.';
  }
  return null;
}

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'enter a valid email address.';
  }
  return null;
}

export function validatePhone(phone: string): string | null {
  const trimmed = phone.trim();
  if (!trimmed) return null;
  if (!/^\+?[0-9\s\-().]{7,20}$/.test(trimmed)) {
    return 'enter a valid phone number.';
  }
  return null;
}

export function getInitials(username: string): string {
  return username.trim().slice(0, 1).toLowerCase();
}
