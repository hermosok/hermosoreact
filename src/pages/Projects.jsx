const Projects = () => {
    const projects = [
        {
            title: 'Portfolio Website',
            description: 'A responsive personal portfolio showcasing my work and skills.',
            tech: ['React', 'CSS', 'JavaScript']
        },
        {
            title: 'E-Commerce Landing Page',
            description: 'Modern landing page design with smooth animations.',
            tech: ['HTML', 'CSS', 'JavaScript']
        },
        {
            title: 'Task Management App',
            description: 'Simple and intuitive task management application.',
            tech: ['React', 'CSS']
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <h2 className="section-title">Projects</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="project-card">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            <div className="project-tech">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="tech-tag">{tech}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default Projects