type Activity = {
  name: string;
  description: string;
};

type Partner = {
  name: string;
  file: string;
  width: number;
  height: number;
};

export const home = {
  coverDescription:
    "We’re a Moroccan non-profit dedicated to music, culture and artistic development.",
  organisation: [
    "Sounds of Morocco is a non-profit electronic music development organisation and independent record label based in Morocco, North Africa.",
    "Our mission is to support and develop a new generation of electronic and traditional artists by fostering an inclusive, diverse, and forward-thinking music ecosystem.",
    "We specialise in artist development, creative mentorship, and cultural exchange, helping artists grow their careers and artistic identity. Our work bridges traditional Moroccan and Amazigh sounds with contemporary electronic music, creating a unique space where heritage and innovation meet.",
    "Through artistic residencies, live events, workshops, and record releases, we provide opportunities for collaboration, experimentation, and professional development, connecting local talent to international platforms.",
  ],
  introduction:
    "We’re a Moroccan non-profit dedicated to electronic music development. We also run an independent record label.",
  mission:
    "We support a new generation of electronic and traditional artists in Morocco.",
  identity:
    "We want artists from different backgrounds to have room to experiment, find collaborators and develop a sound of their own.",
  activities: [
    {
      name: "Artist development",
      description:
        "We help musicians shape their artistic identity and develop their careers.",
    },
    {
      name: "Creative mentorship",
      description:
        "Mentorship and workshops give artists space to work on their practice.",
    },
    {
      name: "Artistic residencies",
      description: "Artists come together to experiment and make music.",
    },
    {
      name: "Cultural exchange",
      description: "We connect Moroccan talent with international platforms.",
    },
    {
      name: "Live events",
      description: "Our programme brings musicians together in performance.",
    },
    {
      name: "Record releases",
      description: "We release music through our independent label.",
    },
  ] satisfies Activity[],
  culture:
    "Our work brings Moroccan and Amazigh musical traditions into conversation with contemporary electronic music. Through workshops and residencies, artists have space to try out those connections together.",
  photograph: {
    file: "/concepts/guimbri-marrakech.webp",
    alt: "A seated musician in red holds a long-necked guimbri in Marrakech.",
    caption:
      "Guimbri player, Marrakech, 13 January 2009. Historical photograph.",
    credit: "Ahron de Leeuw",
    source:
      "https://commons.wikimedia.org/wiki/File:Guimbri_player,_Marrakech.jpg",
    licence: "https://creativecommons.org/licenses/by/2.0/",
  },
  partnerNote:
    "SOM listed these partners on its previous homepage. Current partnerships await confirmation.",
  partners: [
    { name: "L’Blend", file: "lblend.png", width: 932, height: 928 },
    { name: "L’Uzine", file: "luzine_NOBG.png", width: 1170, height: 763 },
    { name: "Kassetta", file: "kassita_NOBG.png", width: 1170, height: 763 },
  ] satisfies Partner[],
  socialLinks: [
    { name: "Instagram", url: "https://www.instagram.com/soundsofmorocco_/" },
    { name: "YouTube", url: "https://www.youtube.com/@Soundsofmoroccoo" },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/soundsofmorocco/",
    },
  ],
  contact: {
    invitation: "Send us your music or get in touch about a collaboration.",
    submission: "https://www.soundsofmorocco.com/submit",
    instagram: "https://www.instagram.com/soundsofmorocco_/",
  },
} as const;
