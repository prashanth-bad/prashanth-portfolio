export type AIExperiment = {
  id: string;
  title: string;
  category: string;
  status: "Completed Experiment" | "Research Experiment" | "Coming Soon" | "Planned Concept";
  badgeType: "completed" | "research" | "coming-soon" | "concept";
  description: string;
  technologies: string[];
  keyFeatures: string[];
  slug?: string;
  isInteractive?: boolean;
  comingSoonNotice?: string;
};

export type AILearningDomain = {
  id: string;
  title: string;
  description: string;
  keyConcepts: string[];
  icon: string;
};

export const aiLabData = {
  headline: "AI Lab & Experimental Workspace",
  subheadline: "Exploring Artificial Intelligence, Machine Learning, Computer Vision, RAG architectures, and AI-driven IoT Security.",
  disclaimer: "This experimental space highlights active AI research projects, machine learning models, and upcoming prototype modules. Functionality is enabled for verified models while in-development tools remain clearly marked.",
  
  learningDomains: [
    {
      id: "machine-learning",
      title: "Machine Learning & Predictive Analytics",
      description: "Supervised and unsupervised models for feature classification, regression, and time-series forecasting.",
      keyConcepts: ["XGBoost", "Random Forest", "Regression Analysis", "Feature Engineering"],
      icon: "TrendingUp"
    },
    {
      id: "computer-vision",
      title: "Computer Vision & Deep Learning",
      description: "Convolutional Neural Networks and transfer learning for visual pattern recognition and image classification.",
      keyConcepts: ["MobileNetV2", "TensorFlow / Keras", "Image Preprocessing", "Transfer Learning"],
      icon: "Eye"
    },
    {
      id: "generative-ai-rag",
      title: "Generative AI & RAG Systems",
      description: "Retrieval-Augmented Generation architectures combining vector embeddings and LLMs to synthesize accurate domain knowledge.",
      keyConcepts: ["Vector Search", "Document Embeddings", "Context Ingestion", "Prompt Engineering"],
      icon: "Sparkles"
    },
    {
      id: "explainable-ai",
      title: "Explainable AI (XAI)",
      description: "Methods and metrics to make black-box machine learning decisions interpretable and auditable.",
      keyConcepts: ["Feature Attribution", "Model Interpretability", "Decision Auditing", "SHAP / LIME Concepts"],
      icon: "HelpCircle"
    },
    {
      id: "ai-iot-security",
      title: "AI for IoT & Cybersecurity",
      description: "Behavioral anomaly detection in IoT network traffic to identify security threats, DDoS patterns, and compromised nodes.",
      keyConcepts: ["Network Traffic Matrix", "Behavioral Baselining", "Anomaly Classification", "Threat Mitigation"],
      icon: "ShieldCheck"
    }
  ] as AILearningDomain[],

  experiments: [
    {
      id: "plant-disease",
      title: "Plant Disease Detection",
      category: "Computer Vision / Deep Learning",
      status: "Completed Experiment",
      badgeType: "completed",
      slug: "plant-disease-detection",
      description: "A deep learning computer vision model utilizing transfer learning with MobileNetV2 to classify agricultural leaf images into healthy vs diseased categories.",
      technologies: ["Python", "TensorFlow", "MobileNetV2", "Computer Vision", "OpenCV"],
      keyFeatures: [
        "Depthwise separable convolutions for lightweight feature extraction",
        "Transfer learning fine-tuned on plant leaf dataset images",
        "High-accuracy disease classification with optimized inference latency"
      ],
      isInteractive: true
    },
    {
      id: "iot-anomaly",
      title: "Lightweight Behavioral Anomaly Detection for IoT",
      category: "Cybersecurity / Machine Learning",
      status: "Research Experiment",
      badgeType: "research",
      slug: "iot-anomaly-detection",
      description: "A machine learning pipeline applying XGBoost and CNN architectures to identify malicious or erratic traffic patterns in IoT networks.",
      technologies: ["Python", "XGBoost", "CNN Architecture", "Network Traffic Analysis", "Scikit-Learn"],
      keyFeatures: [
        "Extracts network-level signals: packet rate, payload sizes, latency, packet loss",
        "Classifies network behavior into normal vs anomalous states",
        "Designed with low computational overhead for edge deployment evaluation"
      ],
      isInteractive: true
    },
    {
      id: "ai-chatbot-assistant",
      title: "AI Portfolio Assistant (RAG Chatbot)",
      category: "Generative AI / RAG",
      status: "Completed Experiment",
      badgeType: "completed",
      description: "An interactive, context-aware AI chatbot assistant powered by Retrieval-Augmented Generation to answer visitor queries about my projects, research papers, and technical experience.",
      technologies: ["Next.js", "TypeScript", "RAG Pipeline", "Vector Embeddings", "LLM Integration"],
      keyFeatures: [
        "Deep context retrieval across project specs, education, skills, and research abstracts",
        "Custom system prompt enforcing strict factual accuracy without hallucination",
        "Interactive conversational UI with Markdown rendering and source attribution"
      ],
      isInteractive: true
    },
    {
      id: "rag-knowledge-base",
      title: "Autonomous Research Knowledge Engine",
      category: "RAG / Document AI",
      status: "Planned Concept",
      badgeType: "concept",
      description: "A semantic search and paper analysis system that ingests academic PDFs and technical documents, building a searchable vector store for instant research indexing.",
      technologies: ["Python", "Vector Indexing", "PDF Parser", "Embeddings", "LangChain Concepts"],
      keyFeatures: [
        "Automated PDF parsing and text chunking",
        "Semantic vector similarity search across paper abstracts",
        "Citation-backed summary generation"
      ],
      isInteractive: false,
      comingSoonNotice: "Planned Experimental Lab — Conceptual design stage."
    },
    {
      id: "edge-sensor-predictor",
      title: "Real-Time Sensor Anomaly Predictor",
      category: "Edge AI / Embedded ML",
      status: "Planned Concept",
      badgeType: "concept",
      description: "An ultra-lightweight microcontroller-compatible ML model (TinyML) to detect hardware sensor drift and environmental anomalies directly at the edge.",
      technologies: ["TinyML", "C++", "Arduino", "ESP8266", "Quantized ML"],
      keyFeatures: [
        "Quantized model weights for microcontrollers with <64KB RAM",
        "Zero-latency anomaly flagging on physical sensor pins",
        "Reduces cloud data transmission by reporting only anomalous events"
      ],
      isInteractive: false,
      comingSoonNotice: "Planned Experimental Lab — Research & feasibility evaluation."
    }
  ] as AIExperiment[]
};
