export type Education = {
  school: string;
  degree: string;
  field?: string;
  location?: string;
  start: string;
  end?: string;
  courses?: string[];
  highlights?: string[];
};

export const education: Education[] = [
  {
    school: "Université Cadi Ayyad - ENS MARRAKECH",
    degree: "Master",
    field: "Technologies Émergentes",
    location: "Marrakech",
    start: "2024-09",
    end: "2026-06",
    courses: [
      "Programmation Avancée",
      "DevOps",
      "Business Intelligence",
      "Développement Web & Multiplateforme",
      "Intelligence Artificielle Avancée",
      "Réalité Augmentée & Virtuelle",
      "Sécurité & Administration Réseau"
    ],
  },
  {
    school: "Université Cadi Ayyad - ENS MARRAKECH",
    degree: "Licence",
    field: "Informatique",
    location: "Marrakech",
    start: "2022-09",
    end: "2024-06",
    courses: [
      "Programmation C",
      "Structure des données ",
      "Système d'exploitation",
      "Architecture des Ordinateurs",
      "Bases de Données",
      "Réseaux Informatiques"
    ],
  },
  
    {
    school: "Lycée Ibn El Arabi",
    degree: "Baccalauréat",
    field: "Sciences Physiques - Option Français",
    location: "CHICHAOUA",
    start: "2019-09",
    end: "2020-06",
  },
];
