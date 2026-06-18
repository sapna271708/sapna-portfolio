import { BarChart3, Database, Brain, Cloud, Code2 } from 'lucide-react';

export const PORTFOLIO_DATA = {
  profile: {
    name: "SAPNA PRAJAPAT",
    titles: ["Data Analyst", "Aspiring Data Scientist", "AI Enthusiast", "Power BI Developer"],
    headline: "Transforming Data into Actionable Insights Through Analytics, Visualization and AI.",
    bio: "Computer Science undergraduate passionate about Data Analytics, Data Science, Business Intelligence, and AI-powered solutions. Dedicated to bridging the gap between raw data execution and strategic product decisions.",
    email: "sapnaprajapat2707@gmail.com",
    linkedin: "https://linkedin.com/in/prajapat-sapna",
    github: "https://github.com/sapna271708",
  },
  stats: [
    { value: "5+", label: "Projects Completed" },
    { value: "2", label: "Industry Internships" },
    { value: "10+", label: "Core Technologies mastered" }
  ],
  techIcons: ["Python", "SQL", "PowerBI", "Tableau", "AWS", "Docker", "AI"],
  skills: [
    {
      category: "DATA ANALYTICS",
      icon: BarChart3,
      skills: [
        { name: "SQL", level: 95 },
        { name: "Power BI", level: 90 },
        { name: "Tableau", level: 85 },
        { name: "Excel", level: 90 },
        { name: "Google Sheets", level: 80 }
      ]
    },
    {
      category: "DATA SCIENCE",
      icon: Database,
      skills: [
        { name: "Pandas & NumPy", level: 90 },
        { name: "Machine Learning", level: 80 },
        { name: "Statistics", level: 85 }
      ]
    },
    {
      category: "AI & GENERATIVE AI",
      icon: Brain,
      skills: [
        { name: "LangChain", level: 80 },
        { name: "Gemini / OpenAI API", level: 85 },
        { name: "FAISS Vector DB", level: 75 },
        { name: "RAG Architectures", level: 80 },
        { name: "Streamlit", level: 85 }
      ]
    },
    {
      category: "CLOUD & DEVOPS",
      icon: Cloud,
      skills: [
        { name: "AWS", level: 75 },
        { name: "Docker", level: 80 },
        { name: "Kubernetes", level: 60 },
        { name: "Jenkins & GitHub Actions", level: 70 },
        { name: "Terraform", level: 65 }
      ]
    },
    {
      category: "PROGRAMMING",
      icon: Code2,
      skills: [
        { name: "Python", level: 95 },
        { name: "Java", level: 75 },
        { name: "JavaScript", level: 80 },
        { name: "C++", level: 70 }
      ]
    }
  ],
  experience: [
    {
      role: "Data Analyst Trainee",
      company: "Upflairs Pvt. Ltd.",
      duration: "Present",
      points: [
        "Cleaned, wrangled, and structurally analyzed complex raw datasets using Python and Pandas Ecosystem.",
        "Built enterprise-grade interactive Power BI and Tableau dashboards to drive operations transparency.",
        "Engineered key performance indicator (KPI) tracking frameworks optimizing corporate metrics visibility."
      ]
    },
    {
      role: "DevOps Engineer Trainee",
      company: "Upflairs Pvt. Ltd.",
      duration: "Prior Engagement",
      points: [
        "Architected scalable infrastructure provisions within Amazon Web Services (AWS).",
        "Containerized distributed modern web applications utilizing Docker.",
        "Managed declarative system environments across Linux kernels and coordinated strict version controls with GitHub workflows."
      ]
    }
  ],
  projects: [
    {
      title: "YouTube RAG Assistant",
      subtitle: "FEATURED ARCHITECTURE PROJECT",
      tech: ["LangChain", "Gemini AI", "FAISS", "Streamlit", "Python"],
      features: ["AI Question Answering over long videos", "Instant pipeline transcript parsing", "Semantic contextual Vector Search engine"],
      featured: true
    },
    {
      title: "Sales Analytics Dashboard",
      tech: ["Power BI", "Excel", "Python"],
      features: ["Dynamic Revenue Analysis matrix", "Customer Cohort Insights profiling", "Granular real-time KPI Tracking cards"]
    },
    {
      title: "Data Science Salary Dashboard",
      tech: ["Power BI", "Python", "Seaborn"],
      features: ["Global compensation landscape scaling", "Market Trend distribution matrix profiles"]
    },
    {
      title: "Netflix Content Analysis",
      tech: ["Power BI", "Python"],
      features: ["Genre Clustering & multi-categorical metrics", "Historical distribution trend analysis"]
    },
    {
      title: "COVID-19 Tracker Dashboard",
      tech: ["Tableau", "Python"],
      features: ["Regional geospatial heat mapping", "Spread vector trend visualization models"]
    }
  ]
};