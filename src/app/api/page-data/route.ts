import { NextResponse } from "next/server";

const experienceData = [
    {
        icon: "/images/icon/tailwind-icon.svg",
        role: "Frontend Developer - Leaders Desk Private Limited",
        location: "Coimbatore, TN",
        startYear: "July 2025",
        endYear: "August 2025",
        bulletPoints: [
            "Built scalable React.js components for an ed-tech platform with 100+ daily active users.",
            "Integrated RESTful APIs for user authentication, registration, and content access.",
            "Enhanced UI responsiveness and achieved a 20% reduction in page load time.",
            "Worked closely with UI/UX designers and backend engineers in Agile sprint cycles.",
            "Leveraged GitHub and CI/CD pipelines for streamlined version control and deployment."
        ]
    },
]

const educationData = [
    {
        date: "Aug 2022 - May 2026",
        title: "B.E. Computer Science and Engineering",
        subtitle: "INFO Institute of Engineering — Coimbatore, TN"
    },
    {
        date: "Jun 2021 - May 2022",
        title: "Higher Secondary",
        subtitle: "St. Theresa's Matriculation Higher Secondary School"
    }
];

const certifications = [
    "UI&UX Design - NoviTech R&D Pvt. Ltd",
    "Paper Presentation - International Conference, ICEICST 2025, Sree Sakthi Engineering College",
    "The Joy of Computing Using Python - NPTEL",
    "DevOps, Agile Methodology - Infosys Springboard",
    "App Development - Oracle Naan Mudhalvan",
    "Event Management Head - Google Developer Group IIE",
    "President Special Aide - CSE Association Club of IIE",
];

const softSkills = [
    "Effective Communication",
    "Logical Thinking",
    "Team Collaboration",
    "Leadership",
    "Content Creation",
    "Adaptability",
    "Volunteering",
];

const languages = ["English", "Tamil", "Hindi"];

const projectOverview = {
    caseStudies: [
        { name: "Emotion-Aware AI Chatbot", url: "https://github.com/Logeshwari-A/Emotion-Aware-AI-Chatbot" },
        { name: "Roomify", url: "https://github.com/Logeshwari-A/Roomify" },
    ],
    sideProjects: [
        { name: "Recipe Book", url: "https://github.com/Logeshwari-A/Recipe-Book" },
    ]
};


export const GET = async () => {
    return NextResponse.json({
        experienceData,
        educationData,
        certifications,
        softSkills,
        languages,
        projectOverview
    });
};