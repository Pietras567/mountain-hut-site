import React from 'react';
import galeria1 from '../assets/galeria1.jpg';
import galeria2 from '../assets/galeria2.jpg';
import galeria3 from '../assets/galeria3.jpeg';
import galeria4 from '../assets/galeria4.jpg';
import galeria5 from '../assets/galeria5.jpg';
import galeria6 from '../assets/galeria6.jpg';

const images = [
    galeria1,
    galeria2,
    galeria3,
    galeria4,
    galeria5,
    galeria6,
];

const Gallery: React.FC = () => {
    return (
        <section id="gallery" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-gray-800 mb-12 text-center">
                    Poznaj Nas
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {images.map((src, index) => (
                        <div key={index} className="overflow-hidden rounded-lg shadow-md">
                            <img
                                src={src}
                                alt={`Widok ze schroniska ${index + 1}`}
                                className="w-full h-full object-cover aspect-video hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;