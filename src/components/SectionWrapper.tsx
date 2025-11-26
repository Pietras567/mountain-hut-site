import React, {type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Props {
    children: ReactNode;
    id: string;
    className?: string;
}

const SectionWrapper: React.FC<Props> = ({ children, id, className = '' }) => {
    return (
        <section id={id} className={`py-20 md:py-32 ${className}`}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="container mx-auto px-4 md:px-8"
            >
                {children}
            </motion.div>
        </section>
    );
};

export default SectionWrapper;