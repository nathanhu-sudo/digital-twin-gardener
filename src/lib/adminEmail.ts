export const ADMIN_EMAIL_LIMITS = {
  subject: 150,
  message: 5000,
} as const;

export function validateAdminEmail(subject: string, message: string): string | null {
  const cleanSubject = subject.trim();
  const cleanMessage = message.trim();

  if (!cleanSubject) return "Add a subject before sending.";
  if (cleanSubject.length > ADMIN_EMAIL_LIMITS.subject) {
    return `Keep the subject under ${ADMIN_EMAIL_LIMITS.subject} characters.`;
  }
  if (!cleanMessage) return "Write a message before sending.";
  if (cleanMessage.length > ADMIN_EMAIL_LIMITS.message) {
    return `Keep the message under ${ADMIN_EMAIL_LIMITS.message} characters.`;
  }

  return null;
}
