import { Experience, Education, Certification } from '../types';

export const experiences: Experience[] = [
  {
    role: 'Technical Head',
    company: 'Meta Coders Club',
    location: 'Pune, India',
    period: '08/2024 – Present',
    bullets: [
      'Led technical operations, overseeing 25 active members including 8 domain heads and cross-functional project coordinators.',
      'Designed and executed hands-on programming bootcamps and algorithmic problem-solving contests for university candidates.',
      'Organized collaborative coding sprints, code audits, and tech talks on emerging frameworks and local model deployments.'
    ]
  }
];

export const education: Education[] = [
  {
    institution: 'Nutan College of Engineering & Research (NCER)',
    degree: 'B.Tech in Computer Science and Engineering',
    gpa: '7.63 CGPA',
    location: 'Pune, India',
    period: '2023 – 2027 (Expected)'
  }
];

export const certifications: Certification[] = [
  {
    id: 'ignite-2026',
    name: 'IGNITE 2026 Hackathon Winner',
    issuer: 'IGNITE Committee',
    date: '2026',
    credentialId: 'SG-IGNITE-2026-W1',
    skills: ['Rapid Prototyping', 'System Architecture', 'Python Automation', 'FastAPI'],
    style: 'gold',
    fileUrl: 'public/certificates/ignite-2026.jpeg'
  },
  {
    id: 'h2f-2025',
    name: 'H2F National Level Hackathon - Top 25 Finalist',
    issuer: 'H2F National Committee',
    date: '2025',
    credentialId: 'SG-H2F-2025-F25',
    skills: ['Machine Learning Model Deployment', 'Team Leadership', 'REST APIs', 'Pitching'],
    style: 'emerald',
    fileUrl: 'public/certificates/h2f-national.jpg'
  },
  {
    id: 'gfg-ml-2026',
    name: 'Machine Learning Certification',
    issuer: 'GeeksforGeeks',
    date: 'March 2026',
    credentialId: 'SG-GFG-ML-88319',
    skills: ['Supervised Learning', 'Feature Engineering', 'Model Tuning', 'Scikit-Learn'],
    style: 'purple',
    fileUrl: 'public/certificates/gfg-ml-certification.jpg'
  },
  {
    id: 'ibm-ai-2024',
    name: 'Enterprise-grade AI Workshop Certificate',
    issuer: 'IBM',
    date: 'August 2024',
    credentialId: 'SG-IBM-AIW-2098',
    skills: ['Enterprise LLMs', 'RAG Systems', 'Watson Studio', 'Cognitive Agents'],
    style: 'blue',
    fileUrl: 'public/certificates/ibm-ai-workshop.jpg'
  },
  {
    id: 'deloitte-da-2024',
    name: 'Data Analytics Virtual Experience',
    issuer: 'Deloitte / Forage',
    date: '2024',
    credentialId: 'SG-DEL-DA-49102',
    skills: ['Data Cleaning', 'PowerBI', 'Business Intelligence', 'Data Quality Analysis'],
    style: 'slate',
    fileUrl: 'public/certificates/deloitte-data-analytics.jpg'
  },
  {
    id: 'tata-dv-2024',
    name: 'Data Visualization Virtual Experience',
    issuer: 'Tata / Forage',
    date: '2024',
    credentialId: 'SG-TAT-DV-77291',
    skills: ['Data Storytelling', 'Dashboard Design', 'Executive Presentation', 'Visual Aesthetics'],
    style: 'slate',
    fileUrl: 'public/certificates/tata-data-visualization.jpg'
  },
  {
    id: 'devdash-2025',
    name: 'Dev-Dash Mini Hackathon Participant',
    issuer: 'Dev-Dash Community',
    date: '2025',
    credentialId: 'SG-DD-MINI-091',
    skills: ['Agile Development', 'Git workflows', 'Front-end Integration'],
    style: 'slate',
    fileUrl: 'public/certificates/devdash-mini-hackathon.jpg'
  },
  {
    id: 'gfg-ds-2024',
    name: 'Data Science Workshop',
    issuer: 'GeeksforGeeks',
    date: '2024',
    credentialId: 'SG-GFG-DS-10394',
    skills: ['Data Preprocessing', 'EDA', 'Matplotlib', 'Exploratory Analysis'],
    style: 'purple',
    fileUrl: 'public/certificates/gfg-data-science-workshop.jpg'
  },
  {
    id: 'college-idea-2024',
    name: 'College Ideathon Participant',
    issuer: 'Nutan College of Engg.',
    date: '2024',
    credentialId: 'SG-NCER-IDEA-24',
    skills: ['Product Ideation', 'Feasibility Audits', 'Technical Pitching'],
    style: 'slate',
    fileUrl: 'public/certificates/college-ideathon.jpg'
  }
];
