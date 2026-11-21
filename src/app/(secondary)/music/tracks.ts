type Track = {
  id: number;
  title: string;
  location?: string;
  note?: string;
  guest?: string;
  duration: string;
};

// Running order of the eight-track OPE MUSIC edition on Apple Music.
export const tracks: readonly Track[] = [
  { id: 1583867749, title: "Paradis", note: "Intro", duration: "4:09" },
  {
    id: 1583867751,
    title: "Tachl7it Trap",
    location: "Agadir",
    duration: "2:20",
  },
  {
    id: 1583867752,
    title: "CASA VIBE",
    location: "Casablanca",
    guest: "rate beats",
    duration: "2:48",
  },
  {
    id: 1583867754,
    title: "De9a mrakchiya",
    location: "Marakesh",
    guest: "rate beats",
    note: "Remix",
    duration: "2:59",
  },
  {
    id: 1583867755,
    title: "GNAWA VIBE",
    location: "Essaouira",
    guest: "omarhaba",
    duration: "3:14",
  },
  { id: 1583867756, title: "Jbala", location: "Tanger", duration: "2:59" },
  { id: 1583867757, title: "Reggada Hit", location: "Oujda", duration: "3:08" },
  { id: 1583867758, title: "Hell", note: "Outro", duration: "2:07" },
];

export const appleAlbum =
  "https://music.apple.com/us/album/moroccan-culture/1583867748";
