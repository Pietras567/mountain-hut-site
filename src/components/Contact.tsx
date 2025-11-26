import React, { useState } from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaChevronDown, FaChevronUp, FaPhone } from 'react-icons/fa';

type ActiveSection = 'none' | 'map' | 'form';

const Contact: React.FC = () => {
    const [activeSection, setActiveSection] = useState<ActiveSection>('none');

    const toggleSection = (section: ActiveSection) => {
        setActiveSection(prev => (prev === section ? 'none' : section));
    };

    const isMapOpen = activeSection === 'map';
    const isFormOpen = activeSection === 'form';

    return (
        <section id="contact" className="py-24 bg-gray-800 text-white">
            <div className="container mx-auto px-6">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold mb-6">Skontaktuj się z nami</h2>
                    <p className="text-lg text-gray-300 mb-8">
                        Masz pytania? Chcesz zarezerwować nocleg? Pamiętaj, że znajdujemy się wysoko w górach - najlepszą formą kontaktu jest telefon.
                    </p>

                    <div className="flex justify-center items-center space-x-8 text-2xl">
                        <div className="flex items-center space-x-2 text-yellow-400">
                            <FaPhone className="text-3xl" />
                            <span className="font-semibold text-white">+48 123 456 789</span>
                        </div>
                        <div className="flex items-center space-x-2 text-yellow-400">
                            <FaEnvelope className="text-3xl" />
                            <span className="font-semibold text-white">rezerwacje@podszczytem.pl</span>
                        </div>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto space-y-4">

                    <div className="bg-gray-700 rounded-lg shadow-xl overflow-hidden">
                        <button
                            onClick={() => toggleSection('map')}
                            className="flex justify-between items-center w-full p-5 text-xl font-semibold hover:bg-gray-600 transition-colors"
                        >
                            <span className='flex items-center gap-3'>
                                <FaMapMarkerAlt className="text-yellow-400" />
                                Zobacz naszą lokalizację na mapie
                            </span>
                            {isMapOpen ? <FaChevronUp className="w-4 h-4" /> : <FaChevronDown className="w-4 h-4" />}
                        </button>

                        <div
                            className={`transition-max-height duration-500 ease-in-out overflow-hidden ${isMapOpen ? 'max-h-[600px]' : 'max-h-0'}`}
                            style={{ transitionProperty: 'max-height' }}
                        >
                            <div className="p-4 border-t border-gray-600">
                                <div className="w-full h-96 rounded-lg overflow-hidden relative">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2606.9590295390713!2d20.06869727747954!3d49.20133677650991!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4715f29ad96377e5%3A0x3e4ac37918ae057a!2sSchronisko%20PTTK%20Morskie%20Oko!5e0!3m2!1spl!2spl!4v1763591406856!5m2!1spl!2spl"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen={true}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Lokalizacja Schroniska"
                                    ></iframe>
                                </div>
                                <p className='text-sm text-gray-400 mt-2 text-center'>Adres: Szlak Czerwony, 34-500 Góry Wysokie. Dostęp tylko pieszo.</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-700 rounded-lg shadow-xl overflow-hidden">
                        <button
                            onClick={() => toggleSection('form')}
                            className="flex justify-between items-center w-full p-5 text-xl font-semibold hover:bg-gray-600 transition-colors"
                        >
                            <span className='flex items-center gap-3'>
                                <FaEnvelope className="text-yellow-400" />
                                Wyślij nam wiadomość
                            </span>
                            {isFormOpen ? <FaChevronUp className="w-4 h-4" /> : <FaChevronDown className="w-4 h-4" />}
                        </button>

                        <div
                            className={`transition-max-height duration-500 ease-in-out overflow-hidden ${isFormOpen ? 'max-h-screen' : 'max-h-0'}`}
                            style={{ transitionProperty: 'max-height' }}
                        >
                            <div className="p-6 border-t border-gray-600">
                                <form className="space-y-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium mb-1 text-gray-300">Imię i Nazwisko</label>
                                        <input type="text" id="name" className="w-full p-3 rounded bg-gray-600 border border-gray-500 focus:border-yellow-400 focus:ring-yellow-400 text-white" required />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium mb-1 text-gray-300">Adres E-mail</label>
                                        <input type="email" id="email" className="w-full p-3 rounded bg-gray-600 border border-gray-500 focus:border-yellow-400 focus:ring-yellow-400 text-white" required />
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium mb-1 text-gray-300">Treść Wiadomości</label>
                                        <textarea id="message" rows={4} className="w-full p-3 rounded bg-gray-600 border border-gray-500 focus:border-yellow-400 focus:ring-yellow-400 text-white" required></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full py-3 bg-yellow-600 hover:bg-yellow-700 text-white font-bold rounded-lg transition-colors"
                                    >
                                        Wyślij Wiadomość
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;