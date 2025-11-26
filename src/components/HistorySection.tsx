import React from 'react';
import SectionWrapper from './SectionWrapper';
import schroniskoStareBg from '../assets/stare-schronisko.jpg';

const stats = [
    { label: 'Rok założenia', value: '1924' },
    { label: 'Wysokość n.p.m.', value: '1890m' },
    { label: 'Miejsc noclegowych', value: '45' },
];

const HistorySection: React.FC = () => {
    return (
        <SectionWrapper id="history" className="bg-stone-50">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h2 className="text-4xl md:text-5xl font-bold text-stone-800">
                        Historia pisana wiatrem i kamieniem
                    </h2>
                    <p className="text-lg text-stone-600 leading-relaxed">
                        Nasze schronisko to nie tylko budynek, to świadek historii gór.
                        Powstało w latach 20. ubiegłego wieku, początkowo jako mała chatka myśliwska.
                        Przetrwało burze dziejowe i niezliczone zimy, by dziś służyć jako bezpieczna
                        przystań dla wędrowców.
                    </p>
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-200">
                        {stats.map((stat) => (
                            <div key={stat.label}>
                                <p className="text-3xl font-bold text-yellow-600">{stat.value}</p>
                                <p className="text-sm text-stone-500 uppercase">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="relative">
                    <div className="absolute inset-0 bg-yellow-600 rounded-lg transform translate-x-4 translate-y-4"></div>
                    <img
                        src={schroniskoStareBg}
                        alt="Stare zdjęcie schroniska"
                        className="relative rounded-lg shadow-xl w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
                    />
                </div>
            </div>
        </SectionWrapper>
    );
};

export default HistorySection;