export type ContactType = "email" | "phone";

export type ContactValidation = {
  valid: boolean;
  type?: ContactType;
  message?: string;
};

function normalizePhoneNumber(value: string) {
  let phone = value.trim().replace(/[^\d+]/g, "");

  if (phone.startsWith("+84")) {
    phone = `0${phone.slice(3)}`;
  } else if (phone.startsWith("84")) {
    phone = `0${phone.slice(2)}`;
  }

  return phone;
}

export function normalizeContact(value: string, type: ContactType) {
  if (type === "email") {
    return `email:${value.trim().toLowerCase()}`;
  }

  return `phone:${normalizePhoneNumber(value)}`;
}

export function validateContact(value: string): ContactValidation {
  const cleanValue = value.trim();

  if (!cleanValue) {
    return {
      valid: false,
      message: "Hãy nhập email hoặc số điện thoại.",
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

  const normalizedPhone = normalizePhoneNumber(cleanValue);
  const vietnamPhoneRegex = /^0(3|5|7|8|9)\d{8}$/;

  if (vietnamPhoneRegex.test(normalizedPhone)) {
    return {
      valid: true,
      type: "phone",
    };
  }

  return {
    valid: false,
    message: "Nhập email hợp lệ hoặc số điện thoại Việt Nam hợp lệ.",
  };
}