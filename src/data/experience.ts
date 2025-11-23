export type ExperienceItem = {
  company: string;
  role: string;
  location?: string;
  start: string;
  end?: string;
  contract?:  "Stage" ;
  achievements: string[];
};

export const experiences: ExperienceItem[] = [
  {
    company: "Saiket Systems",
    role: "Data Analyst / BI",
    location: "Remote ",
    contract: "Stage",
    start: "2025-06",
    end: "2025-07",
    achievements: [
      "Collecté, nettoyé et analysé des données liées aux programmes éducatifs pour appuyer la prise de décision",
      "Développé des tableaux de bord interactifs sous Power BI",
      "Collaboré avec l’équipe pour identifier les problèmes techniques et proposer des solutions basées sur l’analyse des données",
    ],
  },
  {
    company: "Fondation Mohammed VI de Promotion des Œuvres Sociales de l'Education-Formation.",
    role: "Administrative Assistant",
    location: "Marrakech ",
    contract: "Stage",
    start: "2023-06",
    end: "2023-08",
    achievements: [
      "Appuyé le support et l'amélioration des services éducatifs de la fondation",
      "Collaboré avec l'équipe pour diagnostiquer et résoudre les problèmes techniques liés aux services éducatifs",
      "Contribué à la création de rapports sur les programmes et services de la fondation pour suivre les progrès et l'efficacité",
      "Participé à la gestion et à la distribution des prêts logement et des services de santé pour les enseignants et le personnel",
    ],
  }
  
];


