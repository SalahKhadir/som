export const teamCategories = {
  leadership: "Leadership & Direction",
  direction: "Direction & Communications",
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
    displayName: "Imane MZERD",
    role: "Communications Manager & Co-Founder",
    group: "direction",
    portraitPath: "/branding/members/Imane_MZERD.jpeg",
  },
  {
    id: "salma-benanaya",
    displayName: "Salma BENANAYA",
    role: "Project Manager",
    group: "operations",
    portraitPath: "/branding/members/Salma_BENANAYA.jpeg",
  },
  {
    id: "hamza-ajana",
    displayName: "Hamza AJANA",
    role: "Field Operations Coordinator",
    group: "operations",
    portraitPath: "/branding/members/Hamza_AJANA.jpeg",
  },
  {
    id: "zineb-moutaouakil",
    displayName: "Zineb MOUTAOUAKIL",
    role: "Partnerships & Development Manager",
    group: "partnerships",
    portraitPath: "/branding/members/Zineb_MOUTAOUAKIL.jpeg",
  },
  {
    id: "douaa-zenbaa",
    displayName: "Douaa ZENBAA",
    role: "Project Management Assistant",
    group: "operations",
    portraitPath: "/branding/members/Douaa_ZENBAA.jpeg",
  },
  {
    id: "aya-idmairi",
    displayName: "Aya IDMAIRI",
    role: "Partnerships & Development Assistant",
    group: "partnerships",
    portraitPath: "/branding/members/Aya_IDMAIRI.jpeg",
  },
  {
    id: "mouna-moustati",
    displayName: "Mouna MOUSTATI",
    role: "PR Manager",
    group: "partnerships",
    portraitPath: "/branding/members/Mouna_MOUSTATI.jpeg",
  },
  {
    id: "salim-berkaoui",
    displayName: "Salim BERKAOUI",
    role: "Artistic Director & Design",
    group: "creative",
    portraitPath: "/branding/members/Salim_BERKAOUI.jpeg",
  },
  {
    id: "othmane-essadaqa",
    displayName: "Othmane ESSADAQA",
    role: "Graphic Design & Motion Design",
    group: "creative",
    portraitPath: "/branding/members/Othmane_ESSADAQA.jpeg",
  },
  {
    id: "saadia-id-hamouch",
    displayName: "Saadia ID HAMOUCH",
    role: "Graphic Designer",
    group: "creative",
    portraitPath: "/branding/members/Saadia_ID_HAMOUCH.jpeg",
  },
  {
    id: "hatim-fahsi",
    displayName: "Hatim FAHSI",
    role: "Filmmaker & Photographer",
    group: "creative",
    portraitPath: "/branding/members/Hatim_FAHSI.jpeg",
  },
  {
    id: "salah-khadir",
    displayName: "Salah KHADIR",
    role: "Web Developer",
    group: "creative",
    portraitPath: "/branding/members/Salah_KHADIR.jpeg",
  },
];
