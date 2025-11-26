import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaChevronDown, FaMountain } from 'react-icons/fa';
import schroniskoBg from '../assets/schronisko-bg.jpg';

const navItems = [
    { name: 'Historia', href: '#history' },
    { name: 'Oferta', href: '#services' },
    { name: 'Szlaki', href: '#trails' },
    { name: 'Warunki', href: '#weather' },
    { name: 'Galeria', href: '#gallery' },
    { name: 'Kontakt', href: '#contact' },
];

const Hero: React.FC = () => {
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY >= window.innerHeight - 80) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <header className="relative h-screen w-full overflow-hidden flex flex-col justify-center items-center text-white">

                <div
                    className="absolute inset-0 bg-cover bg-center -z-0"
                    style={{ backgroundImage: `url(${schroniskoBg})` }}
                >
                    <div className="absolute inset-0 bg-black/40 z-[-10]" />
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="text-center px-4 relative z-20"
                >

                    <motion.div
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
                        className="mb-6 text-yellow-400 drop-shadow-lg"
                    >
                        <FaMountain className="mx-auto text-7xl md:text-8xl" />
                    </motion.div>

                    <h1 className="text-6xl md:text-9xl font-extrabold tracking-tighter drop-shadow-2xl mb-4">
                        POD SZCZYTEM
                    </h1>
                    <p className="text-xl md:text-3xl font-light tracking-widest uppercase">
                        Schronisko PTTK • 1890 m n.p.m.
                    </p>
                </motion.div>

                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-24"
                >
                    <FaChevronDown className="text-3xl opacity-70" />
                </motion.div>

                {!isSticky && (
                    <div className="absolute bottom-0 w-full">
                        <nav className="bg-white/10 backdrop-blur-xl border-t border-white/30 p-4 w-full">
                            <NavLinks />
                        </nav>
                    </div>
                )}
            </header>

            {isSticky && (
                <motion.nav
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    className="fixed top-0 left-0 w-full h-20 bg-slate-900/90 backdrop-blur-xl z-50 shadow-xl flex items-center justify-center border-b border-white/5"
                >
                    <NavLinks />
                </motion.nav>
            )}
        </>
    );
};

const NavLinks: React.FC = () => (
    <ul className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm md:text-base font-medium uppercase tracking-wider text-white/90">
        {navItems.map((item) => (
            <li key={item.name}>
                <a href={item.href} className="hover:text-yellow-400 transition-colors relative group">
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all group-hover:w-full"></span>
                </a>
            </li>
        ))}
    </ul>
);

export default Hero;