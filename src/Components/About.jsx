import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, Zap, Award, BookOpen, Lightbulb } from 'lucide-react';
import Rajimage from '../assets/Rajimage.jpeg';

const About = () => {
    const strengths = [
        { icon: <Zap />, title: 'Problem Solving', desc: 'Analytical approach to complex challenges' },
        { icon: <Lightbulb />, title: 'Creative Thinking', desc: 'Innovative solutions and fresh perspectives' },
        { icon: <Award />, title: 'Attention to Detail', desc: 'Precision in code and design execution' },
        { icon: <BookOpen />, title: 'Fast Learner', desc: 'Quick adaptation to new technologies' },
    ];

    const education = [
        {
            degree: 'Bachelor of Technology',
            field: 'Computer Science & Engineering',
            institution: 'Swami Vivekananda College of Engineering indore',
            year: '2023 - 2025',
            grade: 'CGPA: 8.5/10',
        },
    ];

    return (
        <section id="about" className="section-padding bg-zinc-950/50 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-secondary/10 rounded-full blur-[150px]" />

            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-black mb-4">
                        About <span className="text-gradient">Me</span>
                    </h2>
                    <p className="text-zinc-500 text-lg">Get to know me better</p>
                </motion.div>

                {/* Profile Section */}
                <div className="grid lg:grid-cols-2 gap-12 mb-20">
                    {/* Profile Image with Frame */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex justify-center items-center"
                    >
                        <div className="relative">
                            {/* Decorative Frame Elements */}
                            <div className="absolute -inset-4 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full opacity-20 blur-xl"></div>
                            <div className="absolute -inset-2 bg-gradient-to-br from-brand-primary via-brand-secondary to-brand-primary rounded-full opacity-50"></div>

                            {/* Image Container - Circular Square */}
                            <div className="relative glass p-3 rounded-full">
                                <div className="relative w-80 h-80 rounded-full overflow-hidden">
                                    <img
                                        src={Rajimage}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                    {/* Overlay Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent"></div>
                                </div>

                                {/* Circular Corner Accents */}
                                <div className="absolute top-2 left-2 w-6 h-6 border-l-4 border-t-4 border-brand-primary rounded-tl-full"></div>
                                <div className="absolute top-2 right-2 w-6 h-6 border-r-4 border-t-4 border-brand-primary rounded-tr-full"></div>
                                <div className="absolute bottom-2 left-2 w-6 h-6 border-l-4 border-b-4 border-brand-secondary rounded-bl-full"></div>
                                <div className="absolute bottom-2 right-2 w-6 h-6 border-r-4 border-b-4 border-brand-secondary rounded-br-full"></div>
                            </div>

                            {/* Floating Badge */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute -bottom-4 -right-4 bg-white text-zinc-950 px-6 py-3 rounded-full font-black shadow-2xl"
                            >
                                <span className="text-brand-primary">3+</span> Years Exp
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Objective Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col justify-center"
                    >
                        <div className="glass p-8 rounded-3xl mb-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-2xl flex items-center justify-center">
                                    <Target className="text-white" size={24} />
                                </div>
                                <h3 className="text-2xl font-bold">Career Objective</h3>
                            </div>
                            <p className="text-zinc-400 leading-relaxed text-lg">
                                Passionate full-stack developer seeking to leverage expertise in modern web technologies
                                to build scalable, user-centric applications. Committed to writing clean, maintainable code
                                while continuously learning and adapting to emerging technologies. Eager to contribute to
                                innovative projects that make a meaningful impact.
                            </p>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4">
                            {[
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="glass p-4 rounded-2xl text-center"
                                >
                                    <div className="text-3xl font-black text-gradient mb-1">{stat.value}</div>
                                    <div className="text-xs text-zinc-500 font-medium">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Education Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-2xl flex items-center justify-center">
                            <GraduationCap className="text-white" size={24} />
                        </div>
                        <h3 className="text-3xl font-bold">Education</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {education.map((edu, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                whileHover={{ y: -5 }}
                                className="glass p-6 rounded-3xl border-l-4 border-brand-primary"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h4 className="text-xl font-bold mb-1">{edu.degree}</h4>
                                        <p className="text-brand-primary font-medium">{edu.field}</p>
                                    </div>
                                    <span className="text-xs font-bold px-3 py-1 bg-zinc-800 rounded-full text-zinc-400">
                                        {edu.year}
                                    </span>
                                </div>
                                <p className="text-zinc-400 mb-2">{edu.institution}</p>
                                <p className="text-sm font-bold text-zinc-500">{edu.grade}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Strengths Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="text-center mb-12">
                        <h3 className="text-3xl font-bold mb-3">Core <span className="text-gradient">Strengths</span></h3>
                        <p className="text-zinc-500">What makes me stand out</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {strengths.map((strength, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -10, scale: 1.05 }}
                                className="glass p-6 rounded-3xl text-center group hover:border-brand-primary/50 transition-all"
                            >
                                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <div className="text-white">{strength.icon}</div>
                                </div>
                                <h4 className="text-lg font-bold mb-2">{strength.title}</h4>
                                <p className="text-sm text-zinc-500">{strength.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
