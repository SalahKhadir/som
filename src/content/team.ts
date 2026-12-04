export const teamCategories = {
  leadership: "Leadership & Direction",
  operations: "Project Management & Operations",
  partnerships: "Partnerships & Communications",
  creative: "Creative & Digital",
} as const;

export type TeamMember = {
  id: string;
  displayName: string;
  role: string;
  group: keyof typeof teamCategories;
  portraitPath: string | null;
};

export const teamMembers: readonly TeamMember[] = [
  {
    id: "yassir-rhmt",
    displayName: "Yassir RHMT",
    role: "Founder & Director",
    group: "leadership",
    portraitPath: "/branding/members/Yassir_RHMT.jpeg",
  },
  {
    id: "imane-mzerd",
    displayName: "Imane Mzerd",
    role: "Communications Manager",
    group: "partnerships",
    portraitPath: "/branding/members/Imane_MZERD.jpeg",
  },
  {
    id: "salma-benanaya",
    displayName: "Salma Benanaya",
    role: "Project Manager",
    group: "operations",
    portraitPath: "/branding/members/Salma_BENANAYA.jpeg",
  },
  {
    id: "hamza-ajana",
    displayName: "Hamza Ajana",
    role: "Field Operations Coordinator",
    group: "operations",
    portraitPath: "/branding/members/Hamza_AJANA.jpeg",
  },
  {
    id: "zineb-moutaouakil",
    displayName: "Zineb Moutaouakil",
    role: "Partnerships & Development Manager",
    group: "partnerships",
    portraitPath: "/branding/members/Zineb_MOUTAOUAKIL.jpeg",
  },
  {
    id: "douaa-zenbaa",
    displayName: "Douaa Zenbaa",
    role: "Project Management Assistant",
    group: "operations",
    portraitPath: "/branding/members/Douaa_ZENBAA.jpeg",
  },
  {
    id: "aya-idmairi",
    displayName: "Aya Idmairi",
    role: "Partnerships & Development Assistant",
    group: "partnerships",
    portraitPath: "/branding/members/Aya_IDMAIRI.jpeg",
  },
  {
    id: "mouna-moustati",
    displayName: "Mouna Moustati",
    role: "PR Manager",
    group: "partnerships",
    portraitPath: "/branding/members/Mouna_MOUSTATI.jpeg",
  },
  {
    id: "salim-berkaoui",
    displayName: "Salim Berkaoui",
    role: "Artistic Director & Design",
    group: "creative",
    portraitPath: "/branding/members/Salim_BERKAOUI.jpeg",
  },
  {
    id: "othmane-essadaqa",
    displayName: "Othmane ESSADAQA",
    role: "Graphic Designer",
    group: "creative",
    portraitPath: "/branding/members/Othmane_ESSADAQA.jpeg",
  },
  {
    id: "saadia-id-hamouch",
    displayName: "Saadia Id Hamouch",
    role: "Graphic Designer",
    group: "creative",
    portraitPath: "/branding/members/Saadia_ID_HAMOUCH.jpeg",
  },
  {
    id: "hatim-fahsi",
    displayName: "Hatim Fahsi",
    role: "Filmmaker",
    group: "creative",
    portraitPath: "/branding/members/Hatim_FAHSI.jpeg",
  },
  {
    id: "salah-khadir",
    displayName: "Salah Khadir",
    role: "Web Developer",
    group: "creative",
    portraitPath: "/branding/members/Salah_KHADIR.jpeg",
  },
];
