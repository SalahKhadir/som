export const MAX_MESSAGE_LENGTH = 500;

export interface DemoFields {
  artistName: string;
  email: string;
  trackUrl: string;
  message: string;
}

export function validateField(name: keyof DemoFields, value: string) {
  const trimmed = value.trim();
  switch (name) {
    case "artistName":
      if (!trimmed) return "Artist or project name is required.";
      if (trimmed.length < 2) return "Please enter at least 2 characters.";
      if (trimmed.length > 150 || /[\r\n]/.test(trimmed))
        return "Use a single line of up to 150 characters.";
      break;
    case "email":
      if (!trimmed) return "Contact email is required.";
      if (trimmed.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(trimmed))
        return "Please enter a valid email address.";
      break;
    case "trackUrl":
      if (!trimmed) return "Track or demo link is required.";
      if (!/^https?:\/\//i.test(trimmed) || trimmed.length > 4096 || !URL.canParse(trimmed))
        return "Please provide a valid web link (https://...).";
      break;
    case "message":
      if (value.length > MAX_MESSAGE_LENGTH)
        return `Message must be ${MAX_MESSAGE_LENGTH} characters or less.`;
  }
}
