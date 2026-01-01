import * as Sentry from '@sentry/react-native';

export const safeExecute = <T>(fn: () => T, fallback?: T): T => {
  try {
    return fn();
  } catch {
    //* Sentry here for logging errors if needed

    Sentry.captureException(new Error('Storage operation failed'));

    return fallback;
  }
}