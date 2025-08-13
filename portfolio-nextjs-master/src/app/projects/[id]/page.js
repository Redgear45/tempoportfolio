"use client"
import { useRouter } from 'next/navigation';



const ProjectDescription = ({params}) => {
    console.log(params)
    // const router = useRouter();
    // const { id } = router.query; // Get the dynamic ID from the URL
    const id=params.id

    console.log(`this is the ${id}`)

    // Convert the ID to a number (or keep as string depending on how your data works)
    const projectId = parseInt(id, 10); // Change this to `id` as string if needed

    // Find the project that matches the ID
    const project = projectsData.find((proj) => proj.id === projectId);
       console.log(project,projectsData)
    if (!project) {
        return <div className="text-white text-center mt-10">Project not found</div>;
    }

    return (
        <div className="container mx-auto px-5 py-10">
            <h1 className="text-white text-4xl font-bold">{project.title}</h1>
            <img src={project.image} alt={project.title} className="w-50 h-80 object-cover rounded-b-md mt-4" />
            <p className="text-gray-300 mt-6">{project.description}</p>

            <div className="mt-8">
                {project.gitUrl && (
                    <a href={project.gitUrl} className="text-blue-500" target="_blank" rel="noopener noreferrer">
                        GitHub Repo
                    </a>
                )}
                {project.previewUrl && (
                    <a href={project.previewUrl} className="ml-4 text-blue-500" target="_blank" rel="noopener noreferrer">
                        Live Preview
                    </a>
                )}
            </div>
        </div>
    );
};

const projectsData = [
    {
        id: 1,
        title: "Weather Website",
        description: "A responsive weather forecasting web application built using HTML, CSS, and JavaScript that fetches real-time weather data from the OpenWeatherMap API. The app allows users to search for any city and displays key weather metrics including temperature, humidity, wind speed, and condition icons.",
        image: "/projects/fsd1.png",
        tag: ["All", "Full Stack","Android", "Cloud", "Nest","PostgreSQL"],
        gitUrl: "www.github.com",
        previewUrl: "/",
    },
    {
        id: 2,
        title: "Quiz App",
        description: "A responsive and interactive web-based quiz application built using HTML, CSS, and JavaScript. The app fetches dynamic quiz questions from a public API (like Open Trivia DB) and presents them to users in a clean, user-friendly interface. It includes real-time scoring, answer validation, and feedback after each question. Designed to work smoothly across devices, it provides a fast and intuitive learning experience.",
        image: "/projects/quiz.png",
        tag: ["All", "Backend","Android","NFC","IOT","Django","PostgreSQL"],
        gitUrl: "/",
        previewUrl: "/",
    },
    {
        id: 3,
        title: "India Insider",
        description: " India Insider is a web-based platform designed to help international travelers connect with knowledgeable Indian locals to uncover the most authentic, offbeat, and culturally rich experiences across the country",
        image: "/projects/indiainsider.png",
        tag: ["All", "Full Stack","Android","Backend", "Ecommerce", "Wallet", "Django","PostgreSQL"],
        gitUrl: "/",
        previewUrl: "/",
    },
    {
        id: 4,
        title: "Text editor",
        description: "A lightweight and user-friendly text editor built using HTML, CSS, and JavaScript. It offers core functionalities like writing, editing, formatting, and saving text, making it ideal for quick note-taking and content creation.",
        image: "/projects/text.png",
        tag: ["All", "Mobile", "Programming", "Android", "NodeJS + ExpressJS","MongoDB"],
        gitUrl: "https://github.com/ashupandey1620/TripDrop",
        previewUrl: "/",
    },
];


export default ProjectDescription;
