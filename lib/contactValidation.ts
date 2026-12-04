export type ContactPayload = {
  name: string;
  email: string;
  topic: string;
  subject: string;
  message: string;
};

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 4000,
} as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function stripControlChars(value: string): string {
  return value.replace(/[\r\n\x00-\x1F\x7F]+/g, " ").trim();
}

export function validateContactFields(input: {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  subject?: unknown;
  message?: unknown;
}): {
  valid: boolean;
  errors: Record<string, string>;
  sanitized: ContactPayload;
} {
  const errors: Record<string, string> = {};

  const name = typeof input.name === "string" ? stripControlChars(input.name) : "";
  const email = typeof input.email === "string" ? stripControlChars(input.email) : "";
  const topic =
    typeof input.topic === "string" && stripControlChars(input.topic)
      ? stripControlChars(input.topic).slice(0, 80)
      : "General Inquiry";
  const subject =
    typeof input.subject === "string" ? stripControlChars(input.subject) : "";
  const message =
    typeof input.message === "string" ? input.message.replace(/\x00/g, "").trim() : "";

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < CONTACT_LIMITS.nameMin) {
    errors.name = `Name must be at least ${CONTACT_LIMITS.nameMin} characters.`;
  } else if (name.length > CONTACT_LIMITS.nameMax) {
    errors.name = `Name must be under ${CONTACT_LIMITS.nameMax} characters.`;
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > CONTACT_LIMITS.emailMax || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!subject) {
    errors.subject = "Please enter a subject.";
  } else if (subject.length < CONTACT_LIMITS.subjectMin) {
    errors.subject = `Subject must be at least ${CONTACT_LIMITS.subjectMin} characters.`;
  } else if (subject.length > CONTACT_LIMITS.subjectMax) {
    errors.subject = `Subject must be under ${CONTACT_LIMITS.subjectMax} characters.`;
  }

  if (!message) {
    errors.message = "Please enter a message.";
  } else if (message.length < CONTACT_LIMITS.messageMin) {
    errors.message = `Message should be at least ${CONTACT_LIMITS.messageMin} characters long.`;
  } else if (message.length > CONTACT_LIMITS.messageMax) {
    errors.message = `Message must be under ${CONTACT_LIMITS.messageMax} characters.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, topic, subject, message },
  };
}
