// Dynamic portfolio data for Rohan R
const PORTFOLIO_DATA = {
    name: "Rohan R",
    status: "AI Engineer Intern @ Kenpath",
    tagline: "I design and ship intelligent systems: real-time voice agents, OCR pipelines and vision models that run on factory floors.",
    rotatingRoles: ["Computer Vision", "OCR Pipelines", "Agentic AI", "Voice Agents", "RAG Systems"],
    location: "Bangalore, India",
    timezone: "Asia/Kolkata",
    stats: [
        { value: 9.48, decimals: 2, label: "CGPA" },
        { value: 2, label: "AI internships" },
        { value: 11, suffix: "+", label: "projects built" }
    ],
    interests: ["Technological innovation", "Video games", "Music"],
    objective: "Aspiring AI and Data Science Engineer specializing in OCR, Computer Vision, and Generative AI. Passionate about building intelligent systems and solving real-world problems through innovation.",
    aboutHtml: `
    <ul style="list-style-type: none; padding: 0;">
        <li style="margin-bottom: 0.5rem;">🎓 <strong>AI & Data Science student</strong> at <strong>Global Academy of Technology</strong> (GPA: 9.48/10)</li>
        <li style="margin-bottom: 0.5rem;">🔭 Specialized in <strong>OCR, Computer Vision</strong>, and <strong>Generative AI</strong></li>
        <li style="margin-bottom: 0.5rem;">🌱 <strong>AI Engineer Intern</strong> at <strong>Kenpath Technologies</strong></li>
        <li style="margin-bottom: 0.5rem;">🤝 Open to collaborating on <strong>Machine Learning, Agentic Systems</strong>, and <strong>Vision AI</strong></li>
        <li style="margin-bottom: 0.5rem;">🎮 Passionate about <strong>Technological Innovation, Video Games</strong>, and <strong>Music</strong></li>
        <li style="margin-bottom: 0.5rem;">📍 Based in <strong>Bangalore, India</strong></li>
    </ul>
    `,
    contact: {
        address: "No.332, Sri Rama Nilaya, 9th Cross, 1st Block, Peenya 1st Stage, Bengaluru North, 560058",
        phone: "+91 7411969633",
        email: "rohanramaswamy12@gmail.com"
    },
    social: {
        github: "https://github.com/rohxn08"
    },
    resume: {url: "https://drive.google.com/file/d/12zDG5SWEZoIMMVF3aB04LFYS4ecl2PX6/view?usp=sharing" // points to PDF placed in project root
    },
    skills: {
        languages: ["Python", "C++", "C", "SQL", "Dart"],
        ai_ml: ["TensorFlow", "PyTorch", "Keras", "Scikit-Learn", "XGBoost", "Pandas", "NumPy", "Matplotlib", "OpenCV", "MediaPipe", "YOLO"],
        genai_nlp: ["Hugging Face", "LLMs", "FAISS", "SentenceTransformers", "Qdrant", "PaddleOCR", "Gemini Realtime API"],
        agentic_ai: ["LangChain", "Mem0", "Langfuse", "LiveKit", "Pydantic", "Prompt Engineering"],
        tools: ["MLflow", "FastAPI", "Docker", "Git", "Streamlit", "Linux", "Tableau", "Power Bi", "Redis"]
    },
    projectCategories: {
        genai: "Generative & Agentic AI",
        cv: "Computer Vision",
        ml: "ML & Data",
        other: "Systems & Tools"
    },
    projects: [
        {
            title: "Apurva Pulse",
            category: "genai",
            summary: "• <strong>Real-Time Agentic AI Voice-Interview Platform</strong> within the <strong>Apurva.ai</strong> ecosystem enabling designers to conduct real-time conversational interviews with experts on societal topics.<br>• <strong>Latency Optimization:</strong> Diagnosed and resolved core bottlenecks (synchronous relevance-judge LLM call & blocking Supabase writes) via async + speculative-caching refactor, cutting latency from <strong>~3s to ~1.8s</strong>.<br>• <strong>Real-Time AI & Turn-Taking:</strong> Built real-time interaction pipelines using <strong>LiveKit</strong> and <strong>Gemini Live API (gemini-3.1-flash-live-preview)</strong>, tuning native Automatic Activity Detection (AAD) to eliminate mid-sentence agent interruptions.<br>• <strong>LiveKit Egress & Recording:</strong> Built audio extraction pipelines from live sessions to persist expert audio recordings as verifiable interview evidence.<br>• <strong>Interview Template Cloning:</strong> Developed template cloning, allowing one interview to branch into multiple independently shareable, traceable child interviews without leaking parent candidate data.",
            tech: ["LiveKit", "Gemini Realtime API", "Supabase", "TimescaleDB", "PostgreSQL"],
            link: "",
            image: "assets/images/avatar_55.png"
        },
        {
            title: "ZipRoute",
            category: "ml",
            summary: "• <strong>AI-Powered Smart Route Optimization</strong> for delivery drivers with >10% route reduction and 87% ETA accuracy.<br>• Full-stack solution combining a <strong>FastAPI Python backend</strong> with a responsive <strong>Flutter Mobile App</strong>.<br>• Features intelligent <strong>OCR Address Extraction</strong> to automatically parse delivery destinations from images.<br>• delivers high reliability (98.5%) and low latency (<1.2s) for real-time logistics management.<br>• Comprehensive <strong>implementation documentation</strong> covering system architecture, testing suites, and performance metrics.",
            tech: ["Python", "FastAPI", "Flutter", "OCR", "Machine Learning"],
            link: "assets/projects/ziproute/index.html",
            github: "https://github.com/rohxn08/ZipRoute",
            image: "assets/images/avatar_44.png",
            iframeDemo: "assets/projects/ziproute/index.html"
        },
        {
            title: "BrainBolt",
            category: "genai",
            summary: "• <strong>Multimodal RAG System</strong> capable of ingesting PDFs, images, web links, and YouTube videos.<br>• Powered by <strong>Google Gemini 1.5 Pro</strong> for high-fidelity summarization and reasoning.<br>• Features a <strong>Quiz Generator</strong> that creates interactive assessments from any uploaded content.<br>• Built with a futuristic <strong>Neural Grid UI</strong> using custom HTML/CSS and a <strong>FastAPI</strong> backend.<br>• Implements <strong>FAISS vector search</strong> for millisecond-latency information retrieval.",
            tech: ["Python", "FastAPI", "LangChain", "FAISS"],
            link: "https://rohxn08-brain-bolt.hf.space",
            github: "https://github.com/rohxn08/BrainBolt",
            image: "assets/images/avatar_33.png",
            iframeDemo: "https://rohxn08-brain-bolt.hf.space/?portfolio=true"
        },
        {
            title: "Face Anti-Spoofing System",
            category: "cv",
            summary: "• <strong>Hybrid biometric security system</strong> combining classical LBP+SVM texture analysis and modern <strong>MobileNetV2 CNN</strong>.<br>• Features <strong>real-time webcam protection</strong> with temporal voting to stabilize predictions and eliminate flickering.<br>• Includes <strong>smart scene detection</strong> that resets logic on subject changes for instant, snappy response.<br>• Supports <strong>dual-mode analysis</strong>: high-fidelity static image verification and low-latency live video streaming.<br>• Polished <strong>Streamlit interface</strong> with visual feedback, bounding boxes, and real-time confidence scoring.",
            tech: ["Python", "OpenCV", "TensorFlow", "Scikit-Learn", "Streamlit"],
            link: "https://github.com/rohxn08/Face-anti-spoofing-system",
            image: "assets/images/avatar_11.png"
        },
        {
            title: "AI-Powered Document Search (RAG)",
            category: "genai",
            summary: "• Full-stack <strong>Retrieval-Augmented Generation (RAG)</strong> system enabling natural language Q&A from uploaded documents.<br>• Features robust ingestion for PDFs, DOCX, TXT, and URLs with <strong>automatic text extraction</strong> and intelligent chunking.<br>• Integrates <strong>FAISS vector database</strong> and Sentence-Transformers for high-speed, accurate similarity search.<br>• Powered by <strong>Google Gemini API/OpenAI</strong> for generating context-aware answers with precise source citations.<br>• User-friendly Streamlit interface with <strong>conversation history tracking</strong> and dockerized deployment support.",
            tech: ["Python", "RAG", "FAISS", "Streamlit", "Google Gemini API"],
            link: "https://github.com/rohxn08/AI-powered-Document-search-using-RAG",
            image: "assets/images/avatar_22.png"
        },
        {
            title: "Sign Language Translator",
            category: "cv",
            summary: "• <strong>Real-time sign language detection</strong> system leveraging OpenCV and MediaPipe for accurate gesture tracking and inference.<br>• Includes a comprehensive pipeline for <strong>dataset creation</strong>: capturing webcam images, structuring data, and training custom classifiers.<br>• Features a <strong>browser-based user interface</strong> for accessible live detection and testing.<br>• Generates detailed <strong>performance metrics</strong> including accuracy scores, classification reports, and confusion matrices.<br>• Incorporates model explainability tools (<strong>LIME & SHAP</strong>) and text-to-speech output to vocalize recognized signs.",
            tech: ["Python", "OpenCV", "MediaPipe", "HTML/CSS"],
            link: "https://github.com/rohxn08/sign-language-translator",
            image: "assets/images/avatar_33.png"
        },
        {
            title: "Automatic Image Enhancer",
            category: "cv",
            summary: "• <strong>Automatic image enhancement</strong> tool that intelligently adjusts brightness and contrast using the <strong>CLAHE algorithm</strong>.<br>• Features a modern, user-friendly web interface built with <strong>Streamlit</strong> for easy uploading and real-time preview.<br>• Includes a robust <strong>CLI mode</strong> for quick batch processing and scripting integration.<br>• Supports all standard image formats (JPG, PNG) with <strong>automatic result saving</strong>.<br>• Built on a high-performance stack of <strong>OpenCV and NumPy</strong> for rapid image processing.",
            tech: ["Python", "NumPy", "OpenCV"],
            link: "https://github.com/rohxn08/Automatic-Image-Enhancer",
            image: "assets/images/avatar_44.png"
        },
        {
            title: "Comparative Score Visualization",
            category: "ml",
            summary: "• Analytic visualization tool for tracking <strong>comparative user wellness scores</strong> over time using Python and Plotly.<br>• Supports <strong>dual data modes</strong>: generating synthetic dummy scenarios and processing real collected datasets (activity, sleep, weight).<br>• Features a dynamic, <strong>interactive web-based interface</strong> with hover-over details for precise trend analysis.<br>• Implements clear <strong>color-coded legends</strong> and distinct user identification for multi-user comparison.<br>• Generates immediate <strong>HTML output</strong> viewable directly in browsers or via Live Server.",
            tech: ["Python", "Plotly", "Pandas", "NumPy", "HTML"],
            link: "https://github.com/rohxn08/Comparative-Score-Visualization-of-wellness-scores",
            image: "assets/images/avatar_55.png"
        },
        {
            title: "Binance Futures Order Bot",
            category: "other",
            summary: "• <strong>CLI-based high-frequency trading bot</strong> for Binance USDT-M Futures with robust error validation.<br>• Supports advanced order strategies including <strong>Stop-WLimit, OCO (emulated)</strong>, TWAP, and Grid trading.<br>• Features centralized <strong>logging system</strong> with error tracing for reliable production monitoring.<br>• Includes a simulation mode ('mock_demo') to <strong>test strategies risk-free</strong> without API keys.<br>• Configurable for both Testnet and Mainnet environments with <strong>secure environment variable management</strong>.",
            tech: ["Python", "CLI"],
            link: "https://github.com/rohxn08/Rohan-Binance_bot",
            image: "assets/images/avatar_66.png"
        },
        {
            title: "MNIST Digit Prediction",
            category: "ml",
            summary: "• Interactive <strong>desktop GUI application</strong> for handwritten digit recognition built with Python and Tkinter.<br>• Features a <strong>real-time drawing canvas</strong> allowing users to sketch digits (0-9) using a mouse input.<br>• Powered by a pre-trained <strong>Convolutional Neural Network (CNN)</strong> model (Keras/TensorFlow) for high-accuracy classification.<br>• Delivers instant <strong>feedback with prediction results</strong> and confidence scores upon clicking 'Predict'.<br>• Lightweight and easy to deploy with utility functions for <strong>canvas clearing</strong> and image preprocessing.",
            tech: ["Python", "Deep Learning"],
            link: "https://github.com/rohxn08/MNIST-digit-prediction",
            image: "assets/images/avatar_11.png"
        },
        {
            title: "Chatting Via Bluetooth",
            category: "other",
            summary: "• Python-based chat system enabling reliable <strong>device-to-device communication</strong> via Bluetooth RFCOMM sockets.<br>• Wrapped in a modern <strong>Flask web interface</strong> for easy browser-based control and message visualization.<br>• Supports <strong>dual operating modes</strong> (Server/Host and Client/Connector) configurable via the UI.<br>• Implements real-time message piping using <strong>Python threading</strong> and subprocess management.<br>• Eliminates complex terminal usage by offering a clean, <strong>unified dashboard</strong> for connection management.",
            tech: ["Python", "Sockets", "Flask", "HTML", "CSS", "JavaScript"],
            link: "https://github.com/rohxn08/Chatting-Via-Bluetooth",
            image: "assets/images/avatar_22.png"
        }
    ],
    experience: [
        {
            role: "AI Engineer Intern",
            company: "Kenpath",
            location: "Bangalore, India",
            timeline: "Aug 2026 – Oct 2026",
            description: "<strong>Apurva Pulse - Real-Time Agentic AI Expert Insight Platform</strong> (Jul 2026 – Present)<br>• <strong>Agentic AI Voice Platform:</strong> Engineered an agentic voice-interview system within the <strong>Apurva.ai</strong> ecosystem, enabling designers to run real-time conversational interviews with experts to surface insights on societal and topical questions.<br>• <strong>Latency Optimization (~3s → ~1.8s):</strong> Diagnosed and resolved dominant latency bottlenecks in the real-time voice pipeline — specifically the synchronous relevance-judge LLM call and blocking Supabase writes — via an async + speculative-caching refactor.<br>• <strong>Real-Time Interaction Pipeline:</strong> Built the core real-time interaction pipeline using <strong>LiveKit</strong> and <strong>Google's Gemini Live API (gemini-3.1-flash-live-preview)</strong>, powering natural spoken conversations between an AI agent and human experts.<br>• <strong>Interruption & Turn-Taking Calibration:</strong> Resolved mid-sentence agent interruption bugs by tuning Gemini Live's native Automatic Activity Detection (AAD) sensitivity settings, improving conversational naturalness and turn-taking accuracy.<br>• <strong>LiveKit Egress & Audio Extraction:</strong> Studied LiveKit Egress architecture and built expert-audio extraction from live sessions, persisting recordings as a verifiable record of interview responses.<br>• <strong>Interview Cloning & PDF Export:</strong> Designed and shipped an interview-cloning feature, letting one interview branch into multiple independently shareable, traceable child interviews without leaking parent-interview candidate data, alongside automated PDF insight report exporting.<br><br><strong>Apurva Lens - Agentic AI Personalization</strong> (Jul 2026 – Present)<br>• Engineered the personalization and memory layer for an Agentic AI societal platform using <strong>Mem0 (mem0ai)</strong> and <strong>Redis</strong> to track and persist user preferences across sessions.<br>• Designed a multi-session voting algorithm that caches session-level preferences in <strong>Redis</strong> and upserts user profiles to <strong>Qdrant</strong>, automatically consolidating preferences after every 5 sessions based on frequency or recency.<br>• Developed a routing pipeline using a specialized mini-agent to parse user prompts, map them to specific archetypes, and relay query context to the main agent for analysis of societal and economic factors.<br>• Integrated customized context controls in the UI, enabling users to choose representation profiles (NGO, MLA, Government Official), toggle database access (Public vs. Private), and adjust reasoning depth (Quick, Medium, Deep Dive).<br>• Implemented a system-prompt filtration layer for <strong>Mem0</strong> to validate memory updates, and configured telemetry and tracing workflows via <strong>Langfuse</strong>."
        },
        {
            role: "Software Engineer Intern",
            company: "ABB India",
            location: "Bangalore, India",
            timeline: "Feb 2026 – Apr 2026",
            description: "<strong>OCR-based Invoice Extraction</strong> (Feb 2026 – Apr 2026)<br>• Built a robust OCR pipeline with PaddleOCR and OpenCV to extract structured text from bilingual invoices.<br>• Implemented ROI-based preprocessing, logo and barcode detection, and production-ready JSON formatting with confidence scores.<br>• Optimized speed and accuracy, handling both Chinese and English templates with automated null value filtering.<br>• Achieved an average processing time of ~2.8 seconds on CPU.<br>• Converted the solution into a standalone executable (.exe) and successfully deployed it for the Chinese ABB team.<br><br><strong>AI-based Defect Detection (MCCB)</strong> (Feb 2026 – Apr 2026)<br>• Developed a <strong>Memory Bank-based Anomaly Detection</strong> system (PatchCore) using <strong>WideResNet50-2</strong> to identify manufacturing defects with high precision.<br>• Engineered an end-to-end pipeline integrating <strong>Hikrobot camera capture, PaddleOCR extraction, ORB & NCC spatial alignment</strong>, and anomaly scoring.<br>• Optimized memory footprint and inference speed by implementing <strong>Coreset Subsampling</strong> and significantly reduced false positives using <strong>Variance Masking</strong>.<br>• Deployed a robust <strong>dual-executable architecture</strong> for real-time factory floor inspection and dynamic memory bank generation for new component variants."
        }
    ],
    education: [
        {
            degree: "B.E. in Artificial Intelligence and Data Science",
            institution: "Global Academy of Technology",
            location: "Bengaluru, Karnataka",
            timeline: "Expected 2026",
            gpa: "9.48/10",
            coursework: [
                "Machine Learning", "Data Structures in C", "Python for Data Science", "Big Data", "SQL", "Deep Learning", "DBMS"
            ]
        },
        {
            degree: "Pre-University Course (PCMB)",
            institution: "MES PU College",
            location: "Bengaluru, Karnataka",
            timeline: "Completed 2022",
            gpa: "90%",
            coursework: ["Physics", "Chemistry", "Mathematics", "Biology"]
        },
        {
            degree: "Secondary School Leaving Certificate (Class X)",
            institution: "St. Mary's High School",
            location: "Bengaluru, Karnataka",
            timeline: "Completed 2020",
            gpa: "97.25%"
        }
    ],
    certifications: [
        "NPTEL: Python for Data Science",
        "NPTEL: Data Science for Engineers",
        "Infosys Springboard: NLP and Web Technology",
        "Infosys Springboard: Python Foundation",
        "Infosys Springboard: Front-End Web Developer"
    ],
    extracurricular: [
        "Participant: Hack A League 3.0 (Global Academy of Technology)"
    ]
};
