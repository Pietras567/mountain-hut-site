import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaStar, FaGlobe } from 'react-icons/fa';

const quickLinks = [
    { name: 'Historia Schroniska', href: '#history' },
    { name: 'Pokoje i Cennik', href: '#services' },
    { name: 'Szlaki Turystyczne', href: '#trails' },
    { name: 'Aktualna Pogoda', href: '#weather' },
];

const partners = [
    { name: 'PTTK', icon: <FaStar />, href: 'https://pttk.pl' },
    { name: 'GOPR', icon: <FaGlobe />, href: 'https://gopr.pl' },
];

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 text-slate-400 pt-16 pb-6">
            <div className="container mx-auto px-4 md:px-8">

                <div className="grid grid-cols-2 gap-12 md:grid-cols-4 md:gap-8 border-b border-slate-700 pb-10">

                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">
                            Schronisko Górskie <span className="text-yellow-400">"Pod Szczytem"</span>
                        </h3>
                        <p className="text-sm leading-relaxed">
                            Twoja bezpieczna przystań w sercu gór. Otwieramy drzwi dla wędrowców od 1924 roku.
                        </p>
                        <div className="flex space-x-4 mt-6">
                            <a href="https://facebook.com" aria-label="Facebook" className="text-slate-500 hover:text-yellow-400 transition-colors">
                                <FaFacebookF size={20} />
                            </a>
                            <a href="https://instagram.com" aria-label="Instagram" className="text-slate-500 hover:text-yellow-400 transition-colors">
                                <FaInstagram size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4 border-b border-yellow-400/50 pb-1 inline-block">
                            Nawigacja
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-sm hover:text-white transition-colors">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4 border-b border-yellow-400/50 pb-1 inline-block">
                            Kontakt i Adres
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex items-center space-x-3">
                                <FaPhone className="text-yellow-400 flex-shrink-0" />
                                <span className="text-sm">+48 123 456 789</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FaEnvelope className="text-yellow-400 flex-shrink-0" />
                                <span className="text-sm">rezerwacje@podszczytem.pl</span>
                            </li>
                            <li className="flex items-start space-x-3">
                                <FaMapMarkerAlt className="text-yellow-400 mt-1 flex-shrink-0" />
                                <span className="text-sm">
                                    Szlak Czerwony, 34-500 Góry Wysokie <br/>
                                    (Dostęp pieszo)
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4 border-b border-yellow-400/50 pb-1 inline-block">
                            Partnerzy i Bezpieczeństwo
                        </h4>
                        <div className="space-y-3">
                            {partners.map((partner) => (
                                <a key={partner.name} href={partner.href} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-sm group">
                                    <span className="text-yellow-400 text-xl group-hover:scale-110 transition-transform">{partner.icon}</span>
                                    <span className="hover:text-white transition-colors">{partner.name}</span>
                                </a>
                            ))}
                            <p className="text-xs pt-4 text-slate-500">
                                Działamy zgodnie z regulaminem PTTK.
                            </p>
                        </div>
                    </div>

                </div>

                <div className="pt-6 text-center text-sm text-slate-600">
                    <p>&copy; {new Date().getFullYear()} Schronisko "Pod Szczytem". Wszelkie prawa zastrzeżone.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;