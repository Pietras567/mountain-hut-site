import React from 'react';
import SectionWrapper from './SectionWrapper';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const testimonials = [
    {
        quote: "Najlepsze schronisko w całych górach! Atmosfera domowa, a szarlotka — niebo w gębie. Polecam każdemu wędrowcowi!",
        author: "Anna K., Kraków",
        rating: 5
    },
    {
        quote: "Czysto, ciepło i obsługa na medal. Widoki z tarasu zapierają dech w piersiach. Na pewno tu wrócimy!",
        author: "Marek Z., Wrocław",
        rating: 5
    },
];

const Testimonials: React.FC = () => {
    return (
        <SectionWrapper id="testimonials" className="bg-white">
            <div className="text-center mb-12">
                <span className="text-yellow-600 font-bold tracking-widest uppercase">Mówią o nas</span>
                <h2 className="text-4xl font-bold mt-2 text-gray-900">Co mówią nasi Goście?</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
                {testimonials.map((t, index) => (
                    <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-lg border-t-4 border-yellow-600">
                        <FaQuoteLeft className="text-yellow-500 text-3xl mb-4 opacity-70" />
                        <p className="italic text-lg text-gray-700 mb-6 leading-relaxed">
                            "{t.quote}"
                        </p>
                        <div className="flex items-center justify-between border-t pt-4">
                            <p className="font-semibold text-gray-800">— {t.author}</p>
                            <div className="flex text-yellow-500">
                                {[...Array(t.rating)].map((_, i) => (
                                    <FaStar key={i} className="w-4 h-4" />
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};
export default Testimonials;