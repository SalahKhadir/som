export const MAX_MESSAGE_LENGTH = 500;

export const STYLES = [
  "House",
  "Afro House",
  "Deep House",
  "Tech House",
  "Melodic House & Techno",
  "Progressive House",
  "Organic House",
  "Minimal / Deep Tech",
  "Techno",
  "Trance",
  "Drum & Bass",
  "Downtempo",
  "Other electronic",
];

const TRACK_HOSTS = /^(?:(?:www\.|m\.|on\.)?soundcloud\.com|(?:www\.)?dropbox\.com|drive\.google\.com)$/;

export interface DemoFields {
  artistName: string;
  email: string;
  trackUrl: string;
  style: string;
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
      if (!TRACK_HOSTS.test(new URL(trimmed).hostname))
        return "Use a SoundCloud, Dropbox or Google Drive link. Other sites aren’t accepted.";
      break;
    case "style":
      if (!STYLES.includes(value)) return "Choose the style closest to your track.";
      break;
    case "message":
      if (value.length > MAX_MESSAGE_LENGTH)
        return `Message must be ${MAX_MESSAGE_LENGTH} characters or less.`;
  }
}
