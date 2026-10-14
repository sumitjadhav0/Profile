import { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    id: "ai-trading-analysis",
    number: "01",
    title: "AI Trading Analysis & Market Prediction",
    category: "AI & ML",
    shortDescription:
      "Machine learning powered financial market analyzer predicting Buy, Hold, and Sell signals with real-time technical indicators.",
    description:
      "A comprehensive financial engineering application combining supervised ML classifiers (XGBoost, Random Forest) with technical indicators (RSI, MACD, Bollinger Bands) to provide predictive probability signals and interactive market visualization.",
    technologies: [
      "Python",
      "Flask",
      "Pandas",
      "Scikit-learn",
      "XGBoost",
      "Chart.js",
      "REST API",
      "Tailwind CSS",
    ],
    highlights: [
      "Engineered machine learning pipelines for automated Buy / Hold / Sell predictive classification.",
      "Integrated real-time financial market data feeds and dynamic candlestick charting.",
      "Optimized model hyperparameters with Scikit-learn for high-precision trade signal forecasting.",
      "Built clean RESTful API endpoints for seamless front-end data consumption and telemetry.",
    ],
    github: "https://github.com/sumitjadhav0",
    featured: true,
    badge: "Flagship ML System",
    metrics: [
      { label: "Prediction Accuracy", value: "84.5%" },
      { label: "Technical Indicators", value: "12+" },
      { label: "Latency", value: "<180ms" },
    ],
  },
  {
    id: "ai-video-assistant",
    number: "02",
    title: "AI Video Intelligence & Q&A Platform",
    category: "AI & ML",
    shortDescription:
      "RAG-based video intelligence platform for automated speech transcription, summarization, and semantic video search.",
    description:
      "Next-generation multimodal video processing application that extracts audio streams, transcribes dialogue via Whisper, chunks and indexes transcripts into vector embeddings, and enables conversational retrieval-augmented generation.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "LangChain",
      "ChromaDB",
      "Whisper AI",
      "Vector Search",
    ],
    highlights: [
      "Implemented automatic speech-to-text transcription utilizing OpenAI Whisper models.",
      "Integrated ChromaDB vector store for dense semantic similarity retrieval across timestamps.",
      "Built interactive conversational interface for instant natural language querying over hour-long videos.",
      "Engineered automated hierarchical executive summary generation.",
    ],
    github: "https://github.com/sumitjadhav0",
    featured: false,
    badge: "RAG & LLM",
  },
  {
    id: "researchmind-agent",
    number: "03",
    title: "ResearchMind — Multi-Agent Research System",
    category: "AI & ML",
    shortDescription:
      "Autonomous multi-agent research assistant that gathers web data, synthesizes insights, and compiles structured analytical reports.",
    description:
      "An autonomous agentic workflow orchestrating specialized LLM agents to plan research inquiries, execute distributed web searches, filter conflicting information, and produce publication-ready briefings.",
    technologies: [
      "Python",
      "LangChain",
      "Mistral AI",
      "Tavily API",
      "Streamlit",
      "Multi-Agent",
    ],
    highlights: [
      "Designed collaborative agent architecture separating planner, researcher, and editor roles.",
      "Connected live web search APIs for up-to-the-minute fact extraction and source citation.",
      "Implemented hallucination-check filters comparing source passages against generated claims.",
      "Crafted intuitive Streamlit UI featuring downloadable markdown and PDF summaries.",
    ],
    github: "https://github.com/sumitjadhav0",
    featured: false,
    badge: "Multi-Agent AI",
  },
  {
    id: "solar-cleaning-system",
    number: "04",
    title: "Automated Solar Panel Cleaning Robot",
    category: "IoT & Embedded",
    shortDescription:
      "Autonomous microcontroller-driven cleaning rover designed to maximize solar photovoltaic energy conversion efficiency.",
    description:
      "An embedded robotics project developed to solve dust accumulation on solar panel arrays. Features dual-axis motor control, high-pressure fluid dispensing, and bidirectional wireless Bluetooth telemetry.",
    technologies: [
      "Arduino Nano",
      "Embedded C++",
      "HC-05 Bluetooth",
      "L298N Motor Driver",
      "Submersible Pump",
      "Hardware Sensors",
    ],
    highlights: [
      "Architected Arduino Nano firmware for precise mechanical traversal and pump scheduling.",
      "Developed wireless Android Bluetooth remote interface for telemetry and manual override.",
      "Demonstrated up to 18% improvement in solar panel power capture in dusty environments.",
      "Engineered fail-safe boundary detection to prevent rover dislodgement from panels.",
    ],
    github: "https://github.com/sumitjadhav0",
    featured: false,
    badge: "Robotics & Hardware",
  },
  {
    id: "movie-recommendation",
    number: "05",
    title: "Vector Similarity Movie Recommender",
    category: "Data Science",
    shortDescription:
      "Content-based recommendation engine utilizing cosine similarity over multi-dimensional film metadata vectors.",
    description:
      "An end-to-end data science project computing text embeddings across cast, directors, genres, and storylines of over 5,000 films to deliver hyper-relevant personalized content discovery.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Cosine Similarity",
      "Streamlit",
      "TMDb API",
    ],
    highlights: [
      "Extracted, sanitized, and tokenized high-dimensional movie metadata datasets.",
      "Applied CountVectorizer and cosine distance matrices to calculate pairwise similarity scores.",
      "Integrated The Movie Database (TMDb) REST API for live poster art and rating telemetry.",
      "Deployed interactive, lightning-fast web UI running on Streamlit Cloud.",
    ],
    github: "https://github.com/sumitjadhav0",
    featured: false,
    badge: "NLP & Similarity",
  },
];