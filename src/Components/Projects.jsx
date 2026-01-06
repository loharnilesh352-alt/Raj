import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            category: 'Web Development',
            image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80',
            description: 'A full-featured online store with payment integration.',
            tags: ['React', 'Node.js', 'Stripe'],
        },
        {
            title: 'Task Management App',
            category: 'UI/UX Design',
            image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&w=800&q=80',
            description: 'Intuitive interface for tracking project progress.',
            tags: ['Figma', 'React', 'Firebase'],
        },
        {
            title: 'Portfolio Website',
            category: 'Frontend',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
            description: 'A modern, dynamic portfolio with smooth animations.',
            tags: ['Vite', 'Tailwind', 'Motion'],
        },
    ];

    return (
        <section id="projects" className="section-padding">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <h2 className="text-4xl font-bold mb-4">Selected <span className="text-gradient">Projects</span></h2>
                        <p className="text-zinc-500 max-w-lg">
                            A collection of work that demonstrates my skills in building
                            high-quality digital solutions.
                        </p>
                    </div>
                    <button className="text-sm font-bold tracking-widest uppercase hover:text-brand-primary transition-colors">
                        View All Work
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="group relative bg-zinc-900 rounded-3xl overflow-hidden glass hover:border-brand-primary/50 transition-colors"
                        >
                            <div className="aspect-video overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            <div className="p-8">
                                <div className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-2 border-l-2 border-brand-primary pl-3">
                                    {project.category}
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                                <p className="text-zinc-400 text-sm mb-6 line-clamp-2">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-[10px] font-bold px-3 py-1 bg-zinc-800 rounded-full text-zinc-400">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-6">
                                    <a href="#" className="flex items-center gap-2 text-sm font-bold hover:text-brand-primary transition-colors">
                                        <ExternalLink size={16} /> Live Demo
                                    </a>
                                    <a href="#" className="flex items-center gap-2 text-sm font-bold hover:text-brand-primary transition-colors">
                                        <Github size={16} /> Code
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
