import { isSupabaseConfigured, supabase } from './supabase';

export interface WaitlistPayload {
  name: string;
  email: string;
}

export type WaitlistResult =
  | { status: 'success'; message: string; name: string; email: string }
  | { status: 'duplicate'; message: string }
  | { status: 'validation_error'; field: 'name' | 'email'; message: string }
  | { status: 'config_error'; message: string }
  | { status: 'error'; message: string };

const EMAIL_REGEX = /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/;

export function validateName(rawName: string): string | null {
  const trimmed = rawName.trim();
  if (!trimmed) {
    return 'Please enter your name.';
  }
  if (trimmed.length < 2) {
    return 'Name must be at least 2 characters.';
  }
  if (trimmed.length > 120) {
    return 'Name must be 120 characters or fewer.';
  }
  return null;
}

export function validateEmail(rawEmail: string): string | null {
  const normalized = rawEmail.trim().toLowerCase();
  if (!normalized) {
    return 'Please enter your email address.';
  }
  if (!EMAIL_REGEX.test(normalized)) {
    return 'Please enter a valid email address (e.g. alex@domain.com).';
  }
  return null;
}

/**
 * Inserts a new waitlist entry into Supabase `public.waitlist`.
 * Uses anon insert-only RLS (no SELECT) and catches Postgres 23505 for duplicates.
 */
export async function joinWaitlist(payload: WaitlistPayload): Promise<WaitlistResult> {
  const cleanName = payload.name.trim();
  const cleanEmail = payload.email.trim().toLowerCase();

  const nameError = validateName(cleanName);
  if (nameError) {
    return { status: 'validation_error', field: 'name', message: nameError };
  }

  const emailError = validateEmail(cleanEmail);
  if (emailError) {
    return { status: 'validation_error', field: 'email', message: emailError };
  }

  if (!isSupabaseConfigured() || !supabase) {
    return {
      status: 'config_error',
      message:
        'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file (see README.md).',
    };
  }

  try {
    const { error } = await supabase.from('waitlist').insert({
      name: cleanName,
      email: cleanEmail,
    });

    if (error) {
      // Postgres unique_violation (duplicate email)
      if (error.code === '23505' || error.message.toLowerCase().includes('duplicate')) {
        return {
          status: 'duplicate',
          message:
            "You're already on the waitlist with this email! We'll reach out as soon as early access opens.",
        };
      }

      if (error.code === '42501') {
        return {
          status: 'error',
          message:
            'Database permission error. Make sure you ran supabase/schema.sql to enable the waitlist insert policy.',
        };
      }

      return {
        status: 'error',
        message: error.message || 'Unable to save your spot right now. Please try again.',
      };
    }

    return {
      status: 'success',
      name: cleanName,
      email: cleanEmail,
      message: `You're on the list, ${cleanName}! We'll email ${cleanEmail} when early access opens.`,
    };
  } catch {
    return {
      status: 'error',
      message: 'Network error while connecting to the waitlist. Please check your connection and try again.',
    };
  }
}
