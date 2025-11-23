export type Project = {
  title: string;
  period?: string;
  tags: string[];
  summary: string;
  impact?: string;
  link?: string;
  repo?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Application de Gestion de Stock",
    period: "2025",
    tags: ["Java", "Spring Boot", "Thymeleaf", "MySQL"],
    summary:
      "Application web permettant la gestion complète du stock : produits, catégories, fournisseurs, mouvements d’entrées et de sorties. Développée avec Spring Boot et Thymeleaf.",
  },
  
  {
    title: "Système d’Analyse des Sentiments et Gestion de l’Expérience Étudiant",
    period: "2023",
    tags: ["Python","NLP", "Text Classification"],
    summary:
      "Développement d’un système intelligent d’analyse des sentiments pour comprendre et améliorer l’expérience étudiante au sein de l’université.",
  },
  {
    title: "Site Web pour un Laboratoire de Recherche Doctorale",
    period: "2022",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    summary:
      "Création et développement d’un site web professionnel pour un laboratoire médical, incluant gestion des équipes, publications, actualités et contact.",
  },
  {
    title: "Plateforme de Gestion des Documents Administratifs",
    period: "2023",
    tags: ["PHP", "MySQL", "Bootstrap"],
    summary:
      "Développement d’une plateforme permettant la gestion, le stockage, la validation et la consultation de documents administratifs.",
    },
  {
    title: "Plateforme E-Learning",
    period: "2022",
    tags: ["Web", "E-Learning", "PHP", "MySQL"],
    summary:
      "Conception et création d’une plateforme d’apprentissage en ligne intégrant cours, utilisateurs, enseignants et suivi pédagogique.",
  },
  
];
