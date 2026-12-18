import amtronLogo from "@/assets/logos/amtron.png"
import hpeLogo from "@/assets/logos/hpe.png"
import iitgLogo from "@/assets/logos/iitg.png"
import nusLogo from "@/assets/logos/nus.png"
import nyuLangoneLogo from "@/assets/logos/nyu-langone.png"
import nyuLogo from "@/assets/logos/nyu.png"
import srmLogo from "@/assets/logos/srm.png"

const unsplash = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=80`

export const profile = {
  name: "Raunak Ahmed",
  roles: ["Machine Learning Engineer", "Software Development Engineer"],
  email: "raunakahmed777@gmail.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/raunak-ahmed-3b3193234/" },
    { label: "GitHub", href: "https://github.com/raunak7777" },
  ],
}

// **…** marks phrases shown highlighted.
export const about = {
  lead: "I’ve never been very good at staying in one lane—and honestly, I think that’s been my biggest advantage.",
  story:
    "Over the last few years, my curiosity has taken me from classrooms in Chennai to research labs in Singapore, back to Guwahati, and now to New York City. Along the way, I’ve tried to make sense of some wonderfully chaotic things: **how economies shift**, **why factory machines fail**, **how wireless signals travel through the air**, and—most recently—**how different parts of the human brain talk to each other**.",
  journey: ["Chennai", "Singapore", "Guwahati", "New York City"],
  onPaper: "I’m a Computer Science grad student at New York University.",
  inPractice: "I’m just someone who loves a good puzzle—especially the messy, real-world kind that doesn’t come with an answer key.",
  closing: "This site is a collection of the things I’ve built, broken, and figured out along the way.",
}

export const experience = [
  {
    role: "Machine Learning Engineer",
    company: "NYU Langone Health",
    logo: nyuLangoneLogo,
    period: "Jun 2026 – Present",
    location: "New York City",
    points: [
      "Curating and preprocessing large-scale MRI datasets and adapting foundational brain imaging models (e.g., vision transformers and 3D CNNs) to develop end-to-end deep learning pipelines for SUDEP (Sudden Unexpected Death in Epilepsy) risk prediction.",
      "Rigorously validating model performance on an independent dataset from an NIH-funded case-control study of SUDEP biomarkers to ensure generalizability and clinical relevance.",
    ],
  },
  {
    role: "Graduate Research Assistant",
    company: "NYU Langone Health",
    logo: nyuLangoneLogo,
    period: "Jan 2026 – Present",
    location: "New York City",
    points: [
      "Developing a novel multi-resolution training framework for Neural Perturbational Inference (NPI) to improve whole-brain effective connectivity estimation from fMRI, cutting inference error by 34% on simulated networks with spatial smoothing artifacts.",
      "Designing thalamo-cortical network simulations to benchmark NPI enhancements — SNR-weighted training, input masking, and ensembles — under mixed spatial resolution and heterogeneous SNR, with Prof. Zhe Chen, Dept. of Neuroscience.",
    ],
  },
  {
    role: "Machine Learning Intern",
    company: "AMTRON (Assam Electronics Development Corporation)",
    logo: amtronLogo,
    period: "Sept 2024 – Oct 2024",
    location: "Guwahati, India",
    points: [
      "Formulated LDAMP-based deep learning framework through rapid prototyping and iterative experimentation for 5G wireless channel estimation, improving accuracy by 23% over baseline; deployed on distributed GPU cluster processing 1M+ samples/hour.",
      "Designed rigorous experimental framework comparing 5+ algorithms through controlled hypothesis testing; conducted statistical analysis across diverse network conditions enabling data-driven deployment decisions.",
    ],
  },
  {
    role: "Research Intern",
    company: "Indian Institute of Technology (IIT) Guwahati",
    logo: iitgLogo,
    period: "Feb 2024 – May 2024",
    location: "Guwahati, India",
    points: [
      "Synthesized real-time fault detection pipeline processing 10K+ sensor readings/min with 94.3% accuracy, preventing equipment failures and reducing operational downtime by 40%. Research published at IEEE EAIS 2024 Conference, Madrid, Spain.",
      "Built CNN-LSTM hybrid for industrial power forecasting, reducing MAPE 17.4% vs. baseline ARIMA across 50+ facilities.",
    ],
  },
  {
    role: "Research Intern",
    company: "National University of Singapore (NUS)",
    logo: nusLogo,
    period: "Dec 2022 – Apr 2023",
    location: "Singapore",
    points: [
      "Developed ensemble forecasting models for financial time series analysis, combining ARIMA, LSTM, and XGBoost through rigorous experimental design; improved forecast accuracy (R² 0.72→0.86) for interest rate prediction informing monetary policy.",
      "Empirically validated time-lagged features and tuned hyperparameters across 8+ forecasting algorithms. Research published at IEEE 2nd International Conference ICNWC 2024.",
    ],
  },
  {
    role: "Academic Intern",
    company: "Hewlett Packard Enterprise (HPE)",
    logo: hpeLogo,
    period: "Dec 2022 – Jan 2023",
    location: "Singapore",
    points: [
      "Completed industrial training at Hewlett Packard Enterprise (HPE) in big data and analytics, gaining hands-on experience with Apache Spark for large-scale distributed data processing and applying data mining techniques to extract insights from complex datasets.",
    ],
  },
]

export const projects = [
  {
    title: "QuantOps: Options Trading Engine",
    tag: "Quant Finance",
    description:
      "Options pricing engine (Black-Scholes, CRR binomial tree, Monte Carlo) behind a FastAPI REST API, with a GARCH + LSTM + HMM volatility ensemble for risk analysts.",
    highlights: ["Sub-50ms API", "~18% better than GARCH"],
    image: unsplash("photo-1611974789855-9c2a0a7236a3"),
    href: "https://github.com/raunak7777/QuantOps-options-engine",
  },
  {
    title: "Domain-Specific Q&A Chatbot (DistilBERT)",
    tag: "NLP",
    description:
      "Fine-tuned DistilBERT on 30K samples to separate correct from incorrect answers to Capital One banking questions, with a real-time demo and REST API.",
    highlights: ["97% test accuracy", "<2% train-val gap"],
    image: unsplash("photo-1677442136019-21780ecad995"),
    href: "https://github.com/raunak7777/DOMAIN-FAQ-AI-BOT",
  },
  {
    title: "DBS ANN Surrogate Brain Approach",
    tag: "Computational Neuroscience",
    description:
      "Multi-resolution training framework for Neural Perturbational Inference, estimating whole-brain effective connectivity from fMRI, benchmarked on thalamo-cortical simulations.",
    highlights: ["34% lower inference error"],
    image: unsplash("photo-1559757175-0eb30cd8c063"),
    href: "https://github.com/raunak7777/DBS-ANN-Surrogate-Brain-Approach",
  },
  {
    title: "IntelliTrack: AI-Powered Agile Platform",
    tag: "Full Stack · AI",
    description:
      "Agile project management for dev teams: issue tracking, backlog grooming, workload and analytics, plus an AI that reads your GitHub repo to show how much of the sprint is really done.",
    highlights: ["GitHub-aware AI"],
    image: unsplash("photo-1531403009284-440f080d1e12"),
    href: "https://github.com/raunak7777/IntelliTrack-AI-Powered-Agile-Intelligence-Platform",
  },
  {
    title: "PV Fault Detection using LSTM",
    tag: "Research · IEEE EAIS 2024",
    description:
      "CNN-LSTM power forecasting and a real-time fault detection pipeline over 10K+ sensor readings a minute. Published at IEEE EAIS 2024, Madrid.",
    highlights: ["94.3% accuracy", "17.4% lower MAPE vs ARIMA"],
    image: unsplash("photo-1509391366360-2e959784a276"),
    href: "https://github.com/raunak7777/PV-Fault-Detection-using-Transformer-LSTM",
  },
]

export const skills = [
  { group: "Languages", items: ["Python", "C/C++", "Java", "SQL", "JavaScript", "R"] },
  { group: "Deep Learning", items: ["PyTorch", "TensorFlow", "JAX", "Keras", "Scikit-learn", "Transformers (BERT, GPT, T5)", "PEFT/LoRA"] },
  { group: "Computer Vision", items: ["Vision Transformers (ViT)", "VLMs", "YOLOv8", "OpenCV", "Image Segmentation", "Object Detection"] },
  { group: "NLP & LLMs", items: ["LangChain", "LangGraph", "RAG", "FAISS", "spaCy", "NLTK", "Ollama", "MCP"] },
  {
    group: "MLOps & Cloud",
    items: ["Docker", "Kubernetes", "MLflow", "AWS (SageMaker, S3, Lambda, EC2)", "FastAPI", "Kafka", "Redis", "PostgreSQL", "Git"],
  },
]

export const publications = [
  {
    title: "Contextual Approaches to Data-Driven Fault Detection in Solar Photovoltaic System",
    venue: "IEEE Evolving and Adaptive Intelligent Systems (EAIS) 2024",
    date: "Jun 28, 2024",
    href: "https://ieeexplore.ieee.org/document/10570026",
  },
  {
    title: "Navigating the Interest Rate Forecasting Landscape: Unveiling ARIMA’s Power and Pitfalls in Comparison to Advanced Machine Learning Models",
    venue: "IEEE 2nd International Conference on Networking and Communications (ICNWC) 2024",
    date: "May 29, 2024",
    href: "https://ieeexplore.ieee.org/document/10537313",
  },
]

export const education = [
  {
    school: "New York University",
    logo: nyuLogo,
    degree: "Master of Science in Computer Science",
    period: "Sept 2025 – May 2027",
    location: "New York, NY",
  },
  {
    school: "SRM Institute of Science and Technology",
    logo: srmLogo,
    degree: "Bachelor of Technology in Computer Science",
    period: "Oct 2021 – May 2025",
    location: "Chennai, India",
  },
]

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`

export const certifications = [
  { name: "Machine Learning Specialization", issuer: "Stanford Online", date: "Oct 2023", url: drive("1rNpI5tvDEsss7F3Mug1j_fm7Af380owF") },
  { name: "Technology Simulation", issuer: "Deloitte", date: "Sep 2023", url: drive("1ZJqUHofsw8yYfd8yu3knBIe4Br9Y7KFN") },
  { name: "Cybersecurity Capstone: Breach Response Case Studies", issuer: "IBM", date: "Sep 2023", url: drive("1XYZass9H_Uj9fPMBQMku1PA7U0VL15gn") },
  { name: "Foundation of Cybersecurity", issuer: "Google", date: "Sep 2023", url: drive("1XKUIx8UnFfz1lw5U3lQ1sIvuJMe477X0") },
  { name: "Penetration Testing, Incident Response and Forensics", issuer: "IBM", date: "Sep 2023", url: drive("1X6B-fDhoIFpypH8T_ljFn-UdXpzsPGL0") },
  { name: "Programming for Everybody (Getting Started with Python)", issuer: "University of Michigan", date: "Sep 2023", url: drive("1WR_65ti4PVt7MMwRszYfTrw03BhLVVc4") },
  { name: "Introduction to Cybersecurity Tools & Cyber Attacks", issuer: "IBM", date: "Sep 2023", url: drive("1WL6QBi-59eqdw7orsDSLn-ihCXBN35JG") },
  { name: "Ethical Hacking Essentials (EHC)", issuer: "EC-Council", date: "Sep 2023", url: drive("1VydTnLdImkW8khiW_5RSH8NUfaOO3RBu") },
  { name: "Data science and Analytics Workshop", issuer: "upGrad", date: "Oct 2022", url: drive("1ysBvoyRNFXozbwdztfy1z0KF4wk86dp9") },
  { name: "Full Stack Web Development Bootcamp", issuer: "Udemy", date: "May 2023", url: drive("1--7vGcIQHVCl9YLw5SfLc1RXHbnXWORX") },
  { name: "CISCO - Operating System Basics", issuer: "Cisco Networking Academy", date: "Apr 2023", url: drive("1zYOJLF9mWYH3C35m7k5Zlu-drm8OT_e1") },
  { name: "AWS Academy Graduate - Machine Learning Foundation", issuer: "Amazon Web Services (AWS)", date: "Apr 2023", url: drive("1JzVOjDdG3J1TKHVHZOElSioQBOJtzEJJ") },
  { name: "Certification in Antenna design and testing", issuer: "Entuple Technologies Pvt. Ltd.", date: "Feb 2022", url: drive("16io-9vFwjuM2Y4KbghpPvjzDgYocQp9Y") },
]
