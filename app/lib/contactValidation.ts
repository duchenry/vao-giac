export type ContactType = "email";

export type ContactValidation = {
  valid: boolean;
  type?: ContactType;
  message?: string;
};

export function normalizeContact(value: string, type: ContactType) {
  return `${type}:${value.trim().toLowerCase()}`;
}

export function validateContact(value: string): ContactValidation {
  const cleanValue = value.trim();

  if (!cleanValue) {
    return {
      valid: false,
      message: "Hãy nhập địa chỉ email.",
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const lowerEmail = cleanValue.toLowerCase();

  if (emailRegex.test(lowerEmail)) {
    return {
      valid: true,
      type: "email",
    };
  }

  return {
    valid: false,
    message: "Hãy nhập một địa chỉ email hợp lệ.",
  };
}