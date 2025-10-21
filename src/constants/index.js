import { meta, digibytz, cloudvision } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript,
    flutter,
    iotx,
    article,
    data,
    firebase,
    python,
    figma,
    springBoot
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: redux,
        name: "Redux",
        type: "State Management",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    },
    {
        imageUrl: flutter,
        name: "Flutter",
        type: "Mobile",
    },
    {
        imageUrl: iotx,
        name: "IoTx",
        type: "IoT",
    },
    {
        imageUrl: article,
        name: "Article",
        type: "Content",
    },
    {
        imageUrl: data,
        name: "Data",
        type: "Analytics",
    },
    {
        imageUrl: firebase,
        name: "Firebase",
        type: "Backend",
    },
    {
        imageUrl: python,
        name: "Python",
        type: "Backend",
    },
    {
        imageUrl: figma,
        name: "Figma",
        type: "Design",
    },
    {
        imageUrl: springBoot,
        name: "Spring Boot",
        type: "Backend",
    }
];

export const experiences = [
    {
        title: "Java Full Stack Development",
        company_name: "Zidio Development Company",
        icon: meta,
        iconBg: "#accbe1",
        date: "2024",
        points: [
            "Full-stack Development using modern web technologies.",
            "Worked with React for frontend development.",
            "Built backend services using Node.js.",
            "Integrated MongoDB for database management.",
            "Developed and maintained web applications using JavaScript.",
        ],
    },
    {
        title: "Frontend Development",
        company_name: "CloudVision",
        icon: cloudvision,
        iconBg: "#a2d2ff",
        date: "2024",
        points: [
            "Contributed to Digital Transformation projects.",
            "Worked with Cloud Technologies for modern solutions.",
            "Assisted in Data Migration processes.",
            "Implemented System Integration solutions.",
            "Collaborated with teams to deliver cloud-based applications.",
        ],
    },
    {
        title: "Hardware Intern",
        company_name: "Digibytz",
        icon: digibytz,
        iconBg: "#fbc3bc",
        date: "2023",
        points: [
            "IoT Hardware & Embedded Systems development.",
            "Worked on IoT Development projects.",
            "Programmed and tested Embedded Systems.",
            "Integrated various Sensors for IoT applications.",
            "Gained hands-on experience with hardware-software integration.",
        ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/PonmadhanD',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/ponmadhan-d',
    }
];

export const projects = [
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'Amazon Price Tracker',
        description: 'Developed a web application that tracks and notifies users of price changes for products on Amazon, helping users find the best deals.',
        link: 'https://github.com/PonmadhanD/Pricetracker.git',
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-yellow',
        name: 'AI Summarizer Application',
        description: 'App that leverages AI to automatically generate concise & informative summaries from lengthy text content, or blogs.',
        link: 'https://github.com/PonmadhanD/AiSuma.git',
    },
    {
        iconUrl: data,
        theme: 'btn-back-green',
        name: 'Music Genre Classification',
        description: 'This project demonstrates an end-to-end machine learning pipeline for multi-class music genre classification using a synthetic dataset. Instead of relying on real-world data, the project generates a fully reproducible dataset simulating audio metadata and numerical features, making it ideal for learning, experimentation, and demonstration purposes.',
        link: 'https://github.com/PonmadhanD/musicGenre_Classification.git',
    },
    {
        iconUrl: article,
        theme: 'btn-back-blue',
        name: 'EvalFlowAI',
        description: 'An intelligent web application for automated assessment of flowcharts, algorithms, and pseudocode using rubric-based evaluation.',
        link: 'https://github.com/PonmadhanD/EvalFlowAI.git',
    },
    {
        iconUrl: car,
        theme: 'btn-back-pink',
        name: 'TripBharat - Tourist Safety App',
        description: 'A React-based application designed to enhance tourist safety by providing real-time alerts, detailed analytics, and location tracking. This app is built for authorities to manage tourist safety effectively and includes features like customizable notifications and a responsive dashboard.',
        link: 'https://github.com/PonmadhanD/safetour-29.git',
    }
];