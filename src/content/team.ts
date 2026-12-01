const artwork = (filename: string) => `/branding/members/${encodeURIComponent(filename)}`;

export const teamCategories = [
  { id: "leadership", title: "Leadership & Direction", image: artwork("Leadership & \nDirection.png") },
  { id: "operations", title: "Project Management & Operations", image: artwork("Project Management & Operations.png") },
  { id: "partnerships", title: "Partnerships & Communications", image: artwork("Partnerships & Communications.png") },
  {
    id: "art-direction",
    title: "Art Direction & Visual Production",
    image: artwork("Art Direction & Visual Production.png"),
  },
  {
    id: "digital-development",
    title: "Digital Development",
    image: artwork("Digital Development.png"),
  },
] as const;

export type TeamGroup = (typeof teamCategories)[number]["id"];

type TeamMember = {
  id: string;
  displayName: string;
  role: string;
  group: TeamGroup;
  portraitPath: string | null;
  portraitPosition?: string;
};

export const teamMembers: readonly TeamMember[] = [
  {
    id: "yassir-rhmt",
    displayName: "Yassir RHMT",
    role: "Founder & Director",
    group: "leadership",
    portraitPath: "/branding/members/Yassir_RHMT.jpeg",
    portraitPosition: "center 39%",
  },
  {
    id: "ahmed-kadiri",
    displayName: "Ahmed KADIRI",
    role: "Executive Manager & Field Operations",
    group: "leadership",
    portraitPath: "/branding/members/Ahmed_KADIRI.jpeg",
  },
  {
    id: "salma-benanaya",
    displayName: "Salma BENANAYA",
    role: "Project Manager",
    group: "operations",
    portraitPath: "/branding/members/Salma_BENANAYA.jpeg",
  },
  {
    id: "douaa-zenbaa",
    displayName: "Douaa ZENBAA",
    role: "Project Management Assistant",
    group: "operations",
    portraitPath: "/branding/members/Douaa_ZENBAA.jpeg",
  },
  {
    id: "hamza-ajana",
    displayName: "Hamza AJANA",
    role: "Field Operations Coordinator",
    group: "operations",
    portraitPath: "/branding/members/Hamza_AJANA.jpeg",
    portraitPosition: "76% top",
  },
  {
    id: "zineb-moutaouakil",
    displayName: "Zineb MOUTAOUAKIL",
    role: "Partnerships & Development Manager",
    group: "partnerships",
    portraitPath: "/branding/members/Zineb_MOUTAOUAKIL.jpeg",
  },
  {
    id: "imane-mzerd",
    displayName: "Imane MZERD",
    role: "Communications Manager",
    group: "partnerships",
    portraitPath: "/branding/members/Imane_MZERD.jpeg",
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
    group: "art-direction",
    portraitPath: "/branding/members/Salim_BERKAOUI.jpeg",
  },
  {
    id: "othmane-essadaqa",
    displayName: "Othmane ESSADAQA",
    role: "Graphic Designer",
    group: "art-direction",
    portraitPath: "/branding/members/Othmane_ESSADAQA.jpeg",
  },
  {
    id: "hatim-fahsi",
    displayName: "Hatim FAHSI",
    role: "Filmmaker",
    group: "art-direction",
    portraitPath: "/branding/members/Hatim_FAHSI.jpeg",
  },
  {
    id: "salah-khadir",
    displayName: "Salah KHADIR",
    role: "Web Developer",
    group: "digital-development",
    portraitPath: "/branding/members/Salah_KHADIR.jpeg",
  },
];
