import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Loader = ({ setLoading }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);

                    setTimeout(() => {
                        setLoading(false);
                    }, 500);

                    return 100;
                }

                return Math.min(prev + Math.floor(Math.random() * 10) + 5, 100);
            });
        }, 100);

        return () => clearInterval(interval);
    }, [setLoading]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
            {/* Wider container so the text stays on one line */}
            <div className="w-full max-w-5xl px-8">

                {/* Welcome Text */}
                <div className="mb-10 flex justify-center">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent whitespace-nowrap text-center">
                        Welcome to Nitheesh Portfolio
                    </h1>
                </div>

                {/* Loading Bar */}
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-secondary"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{
                            ease: "linear",
                            duration: 0.1,
                        }}
                    />
                </div>

            </div>
        </motion.div>
    );
};

export default Loader;