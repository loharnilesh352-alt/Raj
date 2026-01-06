import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Code2,
    Palette,
    Database,
    Cloud,
    Smartphone,
    Terminal,
    Layers,
    Zap
} from 'lucide-react';

const Skills = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const skillCategories = [
        {
            id: 'frontend',
            name: 'Frontend',
            icon: <Code2 />,
            color: 'from-blue-500 to-cyan-500',
            skills: [
                { name: 'React', level: 95, icon: '⚛️' },
                { name: 'JavaScript', level: 92, icon: '🟨' },
                { name: 'TypeScript', level: 88, icon: '🔷' },
                { name: 'Tailwind CSS', level: 96, icon: '🎨' },
                { name: 'Bootstrap', level: 90, icon: '🅱️' },
                { name: 'HTML/CSS', level: 98, icon: '📄' },
            ]
        },
        {
            id: 'backend',
            name: 'Backend',
            icon: <Database />,
            color: 'from-green-500 to-emerald-500',
            skills: [
                { name: 'Node.js', level: 87, icon: '🟢' },
                { name: 'Express.js', level: 85, icon: '🚂' },
                { name: 'MongoDB', level: 82, icon: '🍃' },
                { name: 'Firebase', level: 85, icon: '🔥' },
                { name: 'REST APIs', level: 90, icon: '🔌' },
                { name: 'MERN Stack', level: 88, icon: '🚀' },
            ]
        },
        {
            id: 'tools',
            name: 'Tools & DevOps',
            icon: <Terminal />,
            color: 'from-purple-500 to-pink-500',
            skills: [
                { name: 'Git/GitHub', level: 93, icon: '🔀' },
                { name: 'Postman', level: 88, icon: '📮' },
                { name: 'Vite', level: 90, icon: '⚡' },
                { name: 'VS Code', level: 95, icon: '💻' },
            ]
        },
        {
            id: 'design',
            name: 'Design',
            icon: <Palette />,
            color: 'from-orange-500 to-red-500',
            skills: [
                { name: 'Responsive Design', level: 95, icon: '📱' },
                { name: 'Animation', level: 87, icon: '🎬' },
            ]
        }
    ];

    const allSkills = skillCategories.flatMap(cat =>
        cat.skills.map(skill => ({ ...skill, category: cat.id, categoryColor: cat.color }))
    );

    const displaySkills = activeCategory === 'all'
        ? allSkills
        : skillCategories.find(cat => cat.id === activeCategory)?.skills.map(skill => ({
            ...skill,
            category: activeCategory,
            categoryColor: skillCategories.find(cat => cat.id === activeCategory)?.color
        })) || [];

    return (
        <section id="skills" className="section-padding bg-zinc-950/50 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-[150px]" />
            <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-secondary/10 rounded-full blur-[150px]" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-black mb-6">
                        My <span className="text-gradient">Expertise</span>
                    </h2>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                        A comprehensive toolkit built through years of hands-on experience
                        and continuous learning in modern web development.
                    </p>
                </motion.div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveCategory('all')}
                        className={`px-6 py-3 rounded-full font-bold transition-all ${activeCategory === 'all'
                            ? 'bg-white text-zinc-950'
                            : 'glass hover:border-brand-primary/50'
                            }`}
                    >
                        All Skills
                    </motion.button>
                    {skillCategories.map((category) => (
                        <motion.button
                            key={category.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveCategory(category.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${activeCategory === category.id
                                ? 'bg-white text-zinc-950'
                                : 'glass hover:border-brand-primary/50'
                                }`}
                        >
                            <span className={activeCategory === category.id ? 'text-zinc-950' : 'text-brand-primary'}>
                                {category.icon}
                            </span>
                            {category.name}
                        </motion.button>
                    ))}
                </div>

                {/* Skills Grid */}
                <motion.div
                    layout
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {displaySkills.map((skill, index) => (
                        <motion.div
                            key={`${skill.name}-${skill.category}`}
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="glass p-6 rounded-3xl group hover:border-brand-primary/50 transition-all"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <span className="text-3xl">{skill.icon}</span>
                                    <h3 className="text-xl font-bold">{skill.name}</h3>
                                </div>
                                <span className="text-2xl font-black text-zinc-700 group-hover:text-brand-primary transition-colors">
                                    {skill.level}%
                                </span>
                            </div>

                            {/* Progress Bar */}
                            <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, delay: index * 0.05, ease: "easeOut" }}
                                    className={`h-full bg-gradient-to-r ${skill.categoryColor || 'from-brand-primary to-brand-secondary'}`}
                                />
                            </div>

                            {/* Skill Level Label */}
                            <div className="mt-3 text-xs font-bold text-zinc-500">
                                {skill.level >= 90 ? 'Expert' : skill.level >= 80 ? 'Advanced' : skill.level >= 70 ? 'Intermediate' : 'Proficient'}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Stats Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
                >
                    {[
                        { label: 'Technologies', value: '24+', icon: <Layers /> },
                        { label: 'Years Experience', value: '3+', icon: <Zap /> },
                        { label: 'Projects Completed', value: '50+', icon: <Code2 /> },
                        { label: 'Happy Clients', value: '30+', icon: <Smartphone /> },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass p-6 rounded-3xl text-center"
                        >
                            <div className="text-brand-primary mb-3 flex justify-center">{stat.icon}</div>
                            <div className="text-4xl font-black text-gradient mb-2">{stat.value}</div>
                            <div className="text-sm text-zinc-500 font-medium">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
