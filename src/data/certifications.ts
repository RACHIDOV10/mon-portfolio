export type Certification = {
  title: string;
  issuer: string;
  issueDate: string;        // "YYYY-MM"
  expiryDate?: string;      // "YYYY-MM"
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
  tags?: string[];
  image?: string;           // "/certs/aws-saa.webp"
  imageAlt?: string;        // "Badge AWS SAA"
  status?: "active" | "expired" | "revoked";
};

export const certifications: Certification[] = [
  {
    title: "HIBERNATE & JPA ",
    issuer: "MLIAEdu - Mohamed LACHGAR",
    issueDate: "2025-10",
    tags: ["Hibernate", "JPA", "ORM", "Java", "Database"],
    image: "/certs/HIBERNATE_JPA.jpg",
    imageAlt: "HIBERNATE & JPA ",
    status: "active"
  },
  {
    title: "Programmation JAVA",
    issuer: "MLIAEdu - Mohamed LACHGAR",
    issueDate: "2025-10",
    tags: ["JAVA","OOP"],
    image: "/certs/JAVA.jpg",
    imageAlt: "JAVA",
    status: "active"
  },
  {
    title: "Introduction to Python",
    issuer: "SoloLearn",
    issueDate: "2025-03",
    tags: ["Python","Fundamentals"],
    image: "/certs/into_to_python.jpg",
    imageAlt: "Python",
    status: "active"
  },
  {
    title: "Python Intermediare",
    issuer: "SoloLearn",
    issueDate: "2025-03",
    tags: ["Python","OOP"],
    image: "/certs/python_intermediate.jpg",
    imageAlt: "Python",
    status: "active"
  },
   {
    title: "Python for Data Science",
    issuer: "Cognitive Class",
    issueDate: "2025-08",
    tags: ["Python","Data Science", "Pandas", "NumPy"],
    image: "/certs/IBM Python.jpg",
    imageAlt: "Python",
    status: "active"
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    issueDate: "2024-08",
    tags: ["Data Science", "Python", "Cisco", "ML", "Statistics", "Foundations"],
    image: "/certs/Introduction_to_Data_Science.jpg",
    imageAlt: "Data Science",
    status: "active"
  },
  {
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    issueDate: "2024-09",
    tags: ["Data Analytics", "Cisco", "Analysis", "Statistics", "Business Intelligence"],
    image: "/certs/Data_Analytics_Essentials.jpg",
    imageAlt: "Data",
    status: "active"
  },
  {
    title: "Data Visualisation & Data Warehousing ",
    issuer: "Udemy",
    issueDate: "2024-08",
    tags: ["Data Visualization", "Power BI", "ETL", "Data Warehousing", "BI", "Dashboards", "SQL"],
    image: "/certs/Udemy_data.jpg",
    imageAlt: "DATA",
    status: "active"
  },
  
];