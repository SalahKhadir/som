type TeamMember = {
  id: string;
  displayName: string;
  portraitPath: string;
  displayOrder: number;
  portraitPosition?: string;
  role?: string;
  biography?: string;
};

export const teamMembers: readonly TeamMember[] = [
  {
    id: "ahmed-kadiri",
    displayName: "Ahmed KADIRI",
    portraitPath: "/branding/members/Ahmed_KADIRI.png",
    displayOrder: 1,
  },
  {
    id: "aya-idmairi",
    displayName: "Aya IDMAIRI",
    portraitPath: "/branding/members/Aya_IDMAIRI.png",
    displayOrder: 2,
  },
  {
    id: "douaa-zenbaa",
    displayName: "Douaa ZENBAA",
    portraitPath: "/branding/members/Douaa_ZENBAA.png",
    displayOrder: 3,
  },
  {
    id: "hamza-ajana",
    displayName: "Hamza AJANA",
    portraitPath: "/branding/members/Hamza_AJANA.png",
    displayOrder: 4,
    portraitPosition: "76% top",
  },
  {
    id: "imane-mzerd",
    displayName: "Imane MZERD",
    portraitPath: "/branding/members/Imane_MZERD.png",
    displayOrder: 5,
  },
  {
    id: "othmane-essadaqa",
    displayName: "Othmane ESSADAQA",
    portraitPath: "/branding/members/Othmane_ESSADAQA.png",
    displayOrder: 6,
  },
  {
    id: "saadia-id-hamouch",
    displayName: "Saadia ID HAMOUCH",
    portraitPath: "/branding/members/Saadia_ID_HAMOUCH.png",
    displayOrder: 7,
  },
  {
    id: "salah-khadir",
    displayName: "Salah KHADIR",
    portraitPath: "/branding/members/Salah_KHADIR.png",
    displayOrder: 8,
  },
  {
    id: "salim-berkaoui",
    displayName: "Salim BERKAOUI",
    portraitPath: "/branding/members/Salim_BERKAOUI.png",
    displayOrder: 9,
  },
  {
    id: "salma-benanaya",
    displayName: "Salma BENANAYA",
    portraitPath: "/branding/members/Salma_BENANAYA.png",
    displayOrder: 10,
  },
  {
    id: "yassir-rhmt",
    displayName: "Yassir RHMT",
    portraitPath: "/branding/members/Yassir_RHMT.png",
    displayOrder: 11,
    portraitPosition: "center 39%",
  },
  {
    id: "zineb-moutaouakil",
    displayName: "Zineb MOUTAOUAKIL",
    portraitPath: "/branding/members/Zineb_MOUTAOUAKIL.png",
    displayOrder: 12,
  },
];
