import React from 'react';

export default function Internship() {
    return (
        <section className="py-16 px-6 max-w-4xl mx-auto" id="experience">
            {/* Section Heading */}
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">
                    Internship & Experience
                </h2>
                <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
            </div>

            <div className="space-y-12">
                <div className="relative pl-6 border-l-2 border-gray-200 dark:border-gray-700 hover:border-pink-400 transition-colors duration-300">

                    {/* Timeline Design Dot */}
                    <div className="absolute w-4 h-4 bg-pink-400 rounded-full -left-[9px] top-1.5 shadow-md"></div>

                    {/* Role, Company, and Duration Header */}
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                Web Development Intern
                            </h3>
                            <p className="text-lg font-medium text-pink-600 dark:text-pink-400">
                                ETHIROLI PVT.LTD
                            </p>
                        </div>
                        <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 md:mt-1">
                            MAY 2026 - Present *
                        </span>
                    </div>

                    {/* Key Contributions */}
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300 mb-4">
                        <li className="leading-relaxed">
                            Built clean, responsive user interfaces using React, aligning UI/UX design concepts with robust frontend engineering.
                        </li>
                    </ul>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2">
                        {["React", "UI/UX Design", "HTML", "CSS", "JavaScript"].map((tech, idx) => (
                            <span
                                key={idx}
                                className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}