import React from 'react';
import SectionWrapper from './SectionWrapper';
import { FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';

const Booking: React.FC = () => {
    return (
        <SectionWrapper id="booking" className="bg-yellow-600/10">
            <div className="flex flex-col lg:flex-row items-center justify-between p-8 bg-white rounded-3xl shadow-2xl shadow-yellow-600/20 max-w-5xl mx-auto">

                <div className="lg:w-2/3 text-center lg:text-left mb-6 lg:mb-0">
                    <h2 className="text-3xl font-bold text-gray-800 flex items-center justify-center lg:justify-start gap-3">
                        <FaCalendarAlt className="text-yellow-600" /> Gotów na Nocleg?
                    </h2>
                    <p className="mt-2 text-lg text-gray-600">
                        Sprawdź dostępność i zarezerwuj swój pobyt online. Ciepłe łóżko czeka!
                    </p>
                    <ul className="mt-4 space-y-2 text-gray-700 text-sm">
                        <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> System rezerwacji 24/7</li>
                        <li className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Natychmiastowe potwierdzenie</li>
                    </ul>
                </div>

                <div className="w-full lg:w-auto">
                    <a
                        href="#contact"
                        className="block w-full lg:w-auto text-center py-4 px-10 bg-yellow-600 text-white font-bold text-xl rounded-full shadow-lg hover:bg-yellow-700 transition-colors transform hover:scale-105"
                    >
                        Zarezerwuj Teraz!
                    </a>
                </div>
            </div>
        </SectionWrapper>
    );
};
export default Booking;