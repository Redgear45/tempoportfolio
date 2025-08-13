import React from "react";
import ProjectCard from "./ProjectCard";

const projectsData = [
    {
      id: 1,
      title: "Weather Website",
      description: "A responsive weather forecasting web application built using HTML, CSS, and JavaScript that fetches real-time weather data from the OpenWeatherMap API. The app allows users to search for any city and displays key weather metrics including temperature, humidity, wind speed, and condition icons.",
      image: "/projects/fsd1.png",
      tag: ["All", "Full Stack","Android", "Cloud", "Nest","PostgreSQL"],
      gitUrl: "https://github.com/Redgear45/eather_apphttps://github.com/Redgear45/eather_app",
      previewUrl: "/",
    },
    {
      id: 2,
      title: "Quiz app",
      description:"A responsive and interactive web-based quiz application built using HTML, CSS, and JavaScript. The app fetches dynamic quiz questions from a public API (like Open Trivia DB) and presents them to users in a clean, user-friendly interface. It includes real-time scoring, answer validation, and feedback after each question. Designed to work smoothly across devices, it provides a fast and intuitive learning experience.",
        image: "/projects/quiz.png",
      tag: ["All", "Backend","Android","NFC","IOT","Django","PostgreSQL"],
      gitUrl: "/",
      previewUrl: "/",
    },
    {
      id: 3,
      title: "India Insider",
      description: "India Insider is a web-based platform designed to help international travelers connect with knowledgeable Indian locals to uncover the most authentic, offbeat, and culturally rich experiences across the country",
        image: "/projects/indiainsider.png",
      tag: ["All", "Full Stack","Android","Backend", "Ecommerce", "Wallet", "Django","PostgreSQL"],
      gitUrl: "/",
      previewUrl: "/",
    },
    {
      id: 5,
      title: "Text Editor",
      description: "text editor",
        image: "/projects/text.png",
      tag: ["All", "Web","React", "Tailwind CSS", "NodeJS + ExpressJS","MongoDB"],
      gitUrl: "/",
      previewUrl: "/",
    },
  
  ];


const ProjectSection = () => {
    return (
        <div id="projects">
            <h2 className="text-white mb-4 text-4xl lg:text-4xl font-bold text-center">My Projects</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 ">
                {projectsData.map((project, index) => (
                    <ProjectCard
                        key={project.id}
                        id={project.id}
                        imgUrl={project.image}
                        gitUrl={project.gitUrl}
                        previewUrl={project.previewUrl}
                        title={project.title}
                        description={project.description}
                    />
                ))}
            </div>
        </div>
    );
}

export default ProjectSection;
