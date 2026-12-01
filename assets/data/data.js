// Dynamic portfolio data for Manoj S
const PORTFOLIO_DATA = {
    name: "Manoj S",
    status: "BCA Student | Aspiring Software Developer",
    tagline: "I build real-time computer vision systems — posture correction, sign language translation and ML models from the ground up using Python, OpenCV and MediaPipe.",
    rotatingRoles: ["Computer Vision", "Sign Language AI", "Posture Detection", "Machine Learning", "Python"],
    location: "Koratagere, Karnataka",
    timezone: "Asia/Kolkata",
    stats: [
        { value: 7.3, decimals: 1, label: "CGPA" },
        { value: 5, suffix: "+", label: "projects built" },
        { value: 3, label: "AI domains" }
    ],
    interests: ["AI research", "computer vision", "problem solving"],
    objective: "Motivated BCA student with a strong foundation in Python and Artificial Intelligence. Built hands-on computer vision projects using OpenCV, MediaPipe and Scikit-learn. Eager to contribute to a team and grow in an AI-focused environment.",
    aboutLead: "A passionate Computer Vision developer,",
    aboutRest: "I build real-time AI systems that see and understand the world — posture correction, sign language translation and ML pipelines using Python, OpenCV and MediaPipe.",
    aboutHtml: `
    <ul style="list-style-type: none; padding: 0;">
        <li style="margin-bottom: 0.5rem;">🎓 <strong>BCA student</strong> at <strong>Vidya Vahini First Grade College</strong> (GPA: 7.3/10)</li>
        <li style="margin-bottom: 0.5rem;">👁️ Specialized in <strong>Computer Vision</strong> with OpenCV & MediaPipe</li>
        <li style="margin-bottom: 0.5rem;">🤖 Built real-time <strong>posture correction</strong> and <strong>sign language</strong> systems</li>
        <li style="margin-bottom: 0.5rem;">🔍 Experienced in <strong>AI search algorithms, ML and NLP</strong></li>
        <li style="margin-bottom: 0.5rem;">🤝 Open to collaborating on <strong>Computer Vision, AI Projects</strong>, and <strong>ML applications</strong></li>
        <li style="margin-bottom: 0.5rem;">📍 Based in <strong>Koratagere, Karnataka</strong></li>
    </ul>
    `,
    contact: {
        phone: "+91 81231 37832",
        email: "manudarshi5373@gmail.com"
    },
    social: {
        github: ""
    },
    resume: { url: "https://drive.google.com/file/d/1lznaXZDGACK4KM4lMJP7B0sRTt0EEmn0/view" },
    skills: {
        languages: ["Python", "Java", "C#", "C", "R"],
        ai_ml: ["Scikit-learn", "NumPy", "Pandas", "Matplotlib", "Linear Regression", "Data Preprocessing", "Model Training"],
        genai_nlp: ["OpenCV", "MediaPipe", "Hand Landmark Detection", "Body Landmark Detection", "Real-Time Webcam Processing", "Tokenization", "Stop-Word Removal", "Word Frequency Analysis"],
        agentic_ai: ["BFS", "DFS", "Best First Search", "A*", "AO*", "Backtracking", "Minimax", "Expert Systems", "Constraint Satisfaction", "Predicate Logic"],
        tools: ["Git", "Data Structures", "Stacks", "Queues", "Linear Search", "Binary Search"]
    },
    projectCategories: {
        cv: "Computer Vision",
        ml: "ML & Data",
        ai: "AI Concepts"
    },
    projects: [
        {
            title: "Posture Fix System",
            category: "cv",
            summary: "• <strong>Real-time posture correction</strong> system built in Python to help users identify and fix poor sitting and standing posture.<br>• Used <strong>OpenCV</strong> and <strong>MediaPipe</strong> to track body landmarks from a webcam feed, with <strong>NumPy</strong> to calculate posture angles.<br>• Detects incorrect posture and delivers <strong>instant corrective feedback</strong> to the user in real time.<br>• Demonstrates applied computer vision for practical wellness and ergonomics use cases.",
            tech: ["Python", "OpenCV", "MediaPipe", "NumPy"],
            link: "",
            image: "assets/images/avatar_55.png"
        },
        {
            title: "Sign Language Translator",
            category: "cv",
            summary: "• <strong>Real-time sign language detection</strong> system that converts hand signs into readable text to support communication.<br>• Used <strong>OpenCV</strong> and <strong>MediaPipe</strong> to capture hand landmarks for gesture tracking.<br>• Used <strong>NumPy</strong> and <strong>Pandas</strong> for data preparation and trained a <strong>Scikit-learn</strong> classifier to recognise and classify signs.<br>• End-to-end ML pipeline from data capture through training to real-time inference.",
            tech: ["Python", "OpenCV", "MediaPipe", "NumPy", "Pandas", "Scikit-learn"],
            link: "",
            image: "assets/images/avatar_33.png"
        },
        {
            title: "Machine Learning & Data Lab",
            category: "ml",
            summary: "• Performed <strong>array and matrix operations</strong> in NumPy, and generated and plotted Gaussian distributions with Matplotlib.<br>• Preprocessed datasets with <strong>Pandas</strong>, including handling missing values and normalization.<br>• Built a <strong>Linear Regression prediction model</strong> using Scikit-learn with full training and evaluation pipeline.<br>• Applied <strong>NLP techniques</strong> including tokenization, stop-word removal and word frequency analysis.",
            tech: ["Python", "NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
            link: "",
            image: "assets/images/avatar_44.png"
        },
        {
            title: "AI Search & Problem Solving",
            category: "ai",
            summary: "• Implemented classic <strong>AI search algorithms</strong> including BFS, DFS, Best First Search, <strong>A*</strong> and <strong>AO*</strong> on state-space problems.<br>• Applied algorithms to the <strong>Water Jug</strong> and <strong>Missionaries and Cannibals</strong> problems.<br>• Solved the <strong>8-Queens problem</strong> using backtracking and a Map Coloring problem as a constraint satisfaction problem.<br>• Demonstrates strong fundamentals in AI reasoning and intelligent search.",
            tech: ["Python"],
            link: "",
            image: "assets/images/avatar_11.png"
        },
        {
            title: "Game AI & Knowledge Systems",
            category: "ai",
            summary: "• Built a <strong>forward chaining expert system</strong> and implemented the resolution principle for predicate logic.<br>• Developed a <strong>Tic-Tac-Toe AI</strong> using the Minimax algorithm — an unbeatable game agent.<br>• Built a <strong>rule-based vacuum cleaner agent</strong> demonstrating reflex agent design.<br>• Showcases applied knowledge of logic, game trees and intelligent agent architectures.",
            tech: ["Python"],
            link: "",
            image: "assets/images/avatar_22.png"
        }
    ],
    experience: [
        {
            role: "AI Coursework & Lab Projects",
            company: "Vidya Vahini First Grade College",
            location: "India",
            timeline: "2023 – Present",
            description: "<strong>Machine Learning & Data Handling</strong><br>• Performed array and matrix operations, generated Gaussian distributions, and built a Linear Regression model using Scikit-learn.<br>• Applied NLP techniques including tokenization, stop-word removal and word frequency analysis.<br><br><strong>AI Search & Problem Solving</strong><br>• Implemented BFS, DFS, Best First Search, A* and AO* on the Water Jug and Missionaries and Cannibals problems.<br>• Solved the 8-Queens problem using backtracking and Map Coloring as a CSP.<br><br><strong>Knowledge Representation & Game AI</strong><br>• Built a forward chaining expert system and implemented predicate logic resolution.<br>• Developed a Tic-Tac-Toe AI using Minimax and a rule-based vacuum cleaner agent."
        }
    ],
    education: [
        {
            degree: "Bachelor of Computer Applications (BCA)",
            institution: "Vidya Vahini First Grade College",
            location: "Koratagere, Karnataka",
            timeline: "2024 – Present",
            gpa: "7.3/10",
            coursework: ["Python", "Artificial Intelligence", "Machine Learning", "Computer Vision", "Data Structures", "Algorithms", "NLP"]
        },
        {
            degree: "Pre-University Course (HEBA)",
            institution: "Priyadarshini PU College",
            location: "Koratagere, Karnataka",
            timeline: "2022 – 2024",
            gpa: "83.66%",
            coursework: ["History", "Economics", "Business Studies", "Accountancy"]
        }
    ],
    certifications: [
        "IT-ITES SSC NASSCOM: Digital 101 Journey (CS Fundamentals)",
        "IBM: Certificate of Appreciation — Career Day & Share Out Event, Tumkur",
        "IBM: Getting Started with Artificial Intelligence",
        "Infosys Springboard: Networking Fundamentals",
        "Infosys Springboard: Basics of Python Programming"
    ],
    extracurricular: []
};
