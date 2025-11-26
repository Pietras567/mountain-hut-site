import React from 'react';
import SectionWrapper from './SectionWrapper';
import { FaBed, FaUtensils, FaWifi } from 'react-icons/fa';

const services = [
    {
        icon: <FaBed />,
        title: "Noclegi",
        desc: "Pokoje 2, 4 i 8-osobowe. Nowoczesne sanitariaty na korytarzach. Pościel w cenie.",
        price: "od 60 zł / noc"
    },
    {
        icon: <FaUtensils />,
        title: "Restauracja",
        desc: "Domowe pierogi, kwaśnica na żeberku i kultowa szarlotka. Opcje wegetariańskie.",
        price: "Czynne 8:00 - 20:00"
    },
    {
        icon: <FaWifi />,
        title: "Strefa Chill",
        desc: "Sala z kominkiem, biblioteczka górska, gry planszowe i szybkie Wi-Fi (Starlink).",
        price: "Dla gości gratis"
    }
];

const Services: React.FC = () => {
    return (
        <SectionWrapper id="services" className="bg-gray-100">
            <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">Nasza Oferta</h2>
            <div className="grid md:grid-cols-3 gap-8">
                {services.map((s, i) => (
                    <div key={i} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
                        <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center text-3xl text-gray-600 group-hover:bg-yellow-500 group-hover:text-white transition-colors mb-6">
                            {s.icon}
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-800">{s.title}</h3>
                        <p className="text-gray-600 mb-6">{s.desc}</p>
                        <div className="text-yellow-600 font-bold border-t pt-4 border-gray-100">
                            {s.price}
                        </div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};
export default Services;