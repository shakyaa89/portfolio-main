import { site } from "./site";

export type Project = {
  title: string;
  description: string;
  summary?: string;
  tech: string[];
  github?: string;
  link?: string;
};

export const projects: Project[] = [
  {
    title: "FixLink",
    description:
      "AI-powered home services marketplace using MERN stack, React Native, and Socket.IO for real-time messaging. Features include role-based access (User/Provider/Admin), job posting, offer management, live chat, reviews/ratings, dispute management, provider verification, and admin dashboard. Integrated AI for job validation and chatbot assistance with JWT authentication, Cloudinary uploads, and comprehensive testing.",
    summary:
      "AI-powered marketplace built with MERN, React Native, and Socket.IO. Supports role-based access, job and offer management, real-time chat, reviews, provider verification, dispute handling, and an admin dashboard.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "React Native", "Socket.IO", "JWT", "Cloudinary"],
    github: `${site.github}/fixlink`,
    link: "https://fix-link.netlify.app",
  },
  {
    title: "Vehicle Inventory Management System",
    description:
      "Full-stack web application for vehicle service center and parts retail management using ASP.NET Core, PostgreSQL, and React.js. Features include inventory management, vendor management, sales invoicing, customer management, financial reporting, appointment booking, automated low-stock alerts, overdue payment reminders, and loyalty discount program. Implemented role-based access for Admin, Staff, and Customers.",
    summary:
      "Full-stack vehicle service and parts management system built with ASP.NET Core, PostgreSQL, and React. Covers inventory, vendors, invoicing, appointments, reporting, reminders, loyalty discounts, and role-based access.",
    tech: ["ASP.NET Core", "PostgreSQL", "React.js"],
    github: `${site.github}/Vehicle-Inventory-Management-Backend`,
  },
  {
    title: "Movie Reviews Sentiment Analysis",
    description:
      "Developed a sentiment analysis system to classify movie reviews as positive or negative using Natural Language Processing techniques. Implemented Multinomial Naive Bayes, Logistic Regression, Ensemble Model, and LSTM deep learning models. Achieved 87.9% accuracy with Logistic Regression.",
    tech: ["Python", "NumPy", "Pandas", "Scikit-learn", "TensorFlow", "Matplotlib"],
    github: `${site.github}/Movie-Reviews-Sentiment-Analysis`,
  },
  {
    title: "MediConnect",
    description:
      "Hospital appointment and staff management system with role-based access using Java, JSP, JSTL, JDBC, Servlets, and MySQL.",
    tech: ["Java", "JSP", "JSTL", "JDBC", "Servlets", "MySQL"],
    github: "https://github.com/aayushsthaa/mediconnect",
  },
  {
    title: "Land Rental System",
    description:
      "CLI-based application for users to buy and sell land, incorporating file storage and user interaction.",
    tech: ["Python", "Pandas", "Matplotlib", "NumPy"],
    github: "https://github.com/shakyaa89/Land-Rental-System",
  },
  {
    title: "Weather App",
    description:
      "Developed a weather app that shows the weather of a city entered by the user. OpenWeather API is used to fetch the weather data.",
    tech: ["React.js", "OpenWeather API"],
    github: "https://github.com/shakyaa89/react-weather-app",
    link: "https://shashwat-weather-app.netlify.app/",
  },
  {
    title: "Quiz App",
    description:
      "Developed a Quiz App to create and manage question sets with multiple questions and choices, featuring dynamic forms, correct answer selection, JWT-based authentication, and responsive Tailwind CSS UI.",
    tech: ["React.js", "MongoDB", "Express.js", "Node.js", "TailwindCSS"],
    github: "https://github.com/shakyaa89/Fullstack-Webapp",
  },
  {
    title: "Movie Details App",
    description:
      "A responsive movie details app using TMDB API to browse and view movies with posters, overviews, and release dates.",
    tech: ["React.js", "Express.js", "Node.js", "TailwindCSS"],
    github: "https://github.com/shakyaa89/react-movie-details",
    link: "https://shashwat-movie-app.netlify.app/",
  },
  {
    title: "Chat App",
    description:
      "A MERN-based chat app using Socket.IO featuring real-time messaging, authentication and media sharing. It stores conversations in MongoDB, provides instant updates, and ensures seamless user communication.",
    tech: [
      "React.js",
      "Express.js",
      "Node.js",
      "MongoDB",
      "Socket.IO",
      "JWT Authentication",
      "TailwindCSS",
    ],
    github: "https://github.com/shakyaa89/mern-chat-app",
  },
];
