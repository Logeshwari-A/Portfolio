import { NextResponse } from "next/server";

const featureWork = [
    {
        title: "Emotion-Aware AI Chatbot",
        description: "Intelligent Emotion-Driven Conversational Assistant built with FastAPI, React, and LLM APIs. Implements emotion detection and empathetic responses.",
        roles: ["Full Stack Developer", "Frontend Developer"],
        image: "/images/feature-work/feature-img-1.png",
        stack: "FastAPI (Python), React (Vite), LLM APIs",
        points: [
            "Developed a full-stack chatbot for real-time conversations.",
            "Implemented emotion detection and confidence-based handling for sentiment-aware replies.",
            "Built an agentic decision layer with emotional trend analysis and strategy selection.",
            "Integrated LLM APIs to generate empathetic, context-aware responses with dynamic prompts.",
            "Added persistent memory and long-term summary generation for personalization.",
        ],
        link: "https://github.com/Logeshwari-A/Emotion-Aware-AI-Chatbot"
    },
    {
        title: "Roomify",
        description: "Full-stack MERN solution with admin-driven booking approval flows, JWT authentication, and role-based authorization.",
        roles: ["Full Stack Developer", "Backend Developer"],
        image: "/images/feature-work/feature-img-2.png",
        stack: "MERN Stack, JWT, Material UI",
        subtitle: "Smart Room Reservation Platform",
        points: [
            "Engineered a full-stack MERN solution with admin-driven booking approval flows.",
            "Implemented JWT-based authentication and role-based authorization.",
            "Built responsive UI flows using Material UI.",
            "Developed RESTful APIs for room reservations and user administration.",
        ],
        link: "https://github.com/Logeshwari-A/Roomify"
    },
    {
        title: "Recipe Book",
        description: "Dynamic web application with full CRUD capabilities, user authentication, and optimized SQL queries for improved performance.",
        roles: ["Full Stack Developer", "Frontend Developer"],
        image: "/images/feature-work/feature-img-1.png",
        stack: "Web Stack, SQL",
        subtitle: "Interactive Recipe Sharing Web Platform",
        points: [
            "Built a dynamic web application with full CRUD capabilities.",
            "Implemented user authentication and robust recipe search features.",
            "Optimized SQL queries to improve performance and response times.",
        ],
        link: "https://github.com/Logeshwari-A/Recipe-Book"
    }
]

export const GET = async () => {
    return NextResponse.json({
        featureWork
    });
};