import ProjectCard from "@/components/project/ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard. Built with React, Node.js, and PostgreSQL.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "AWS"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com"
    },
    {
      title: "Task Management App",
      description: "A collaborative project management tool with real-time updates, team chat, and advanced analytics. Features drag-and-drop interface and mobile responsiveness.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      technologies: ["React", "TypeScript", "Socket.io", "MongoDB", "Express"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com"
    },
    {
      title: "Weather Analytics Dashboard",
      description: "Data visualization platform that aggregates weather data from multiple APIs. Features interactive charts, forecasting, and location-based insights.",
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
      technologies: ["Vue.js", "D3.js", "Python", "FastAPI", "Redis"],
      githubUrl: "https://github.com",
    },
    {
      title: "Social Media Scheduler",
      description: "Automated social media posting tool with content calendar, analytics tracking, and multi-platform support. Streamlines social media management for businesses.",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop",
      technologies: ["Next.js", "Prisma", "NextAuth", "Tailwind", "Vercel"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com"
    },
    {
      title: "AI Content Generator",
      description: "Machine learning powered content generation tool that helps writers create blog posts, social media content, and marketing copy with customizable tone and style.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      technologies: ["Python", "TensorFlow", "React", "Flask", "Docker"],
      githubUrl: "https://github.com",
    },
    {
      title: "Fitness Tracking Mobile App",
      description: "Cross-platform mobile application for fitness enthusiasts. Features workout tracking, nutrition logging, progress analytics, and social challenges.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      technologies: ["React Native", "Firebase", "TypeScript", "Expo", "GraphQL"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com"
    }
  ];

  return (
    <div className="pt-20 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              My <span className="bg-text-gradient bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of applications I've built using modern technologies and best practices
            </p>
          </div>

          {/* Filter buttons - could be enhanced later */}
          <div className="flex justify-center">
            <div className="flex flex-wrap gap-2">
              {["All", "Web Apps", "Mobile", "APIs", "Data Science"].map((filter) => (
                <button
                  key={filter}
                  className={`px-4 py-2 rounded-full transition-colors ${
                    filter === "All" 
                      ? "bg-primary text-primary-foreground shadow-primary" 
                      : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                image={project.image}
                technologies={project.technologies}
                githubUrl={project.githubUrl}
                liveUrl={project.liveUrl}
              />
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center space-y-4 pt-12">
            <h2 className="text-2xl font-bold">Interested in working together?</h2>
            <p className="text-muted-foreground">
              I'm always open to discussing new opportunities and interesting projects.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:shadow-primary transition-all duration-300 hover:-translate-y-1"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;