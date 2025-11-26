import React from 'react';
import SectionWrapper from './SectionWrapper';
import { FaHiking } from 'react-icons/fa';

const trails = [
    { color: 'red', name: 'Na Główny Szczyt', time: '2h 30min', diff: 'Trudny' },
    { color: 'blue', name: 'Do Doliny Pięciu Stawów', time: '1h 15min', diff: 'Średni' },
    { color: 'green', name: 'Ścieżka Przyrodnicza', time: '45min', diff: 'Łatwy' },
    { color: 'black', name: 'Grań "Orla"', time: '4h 00min', diff: 'Ekspert' },
];

const Trails: React.FC = () => {
    return (
        <SectionWrapper id="trails" className="bg-white">
            <div className="text-center mb-12">
                <span className="text-yellow-600 font-bold tracking-widest uppercase">Wyrusz w drogę</span>
                <h2 className="text-4xl font-bold mt-2 text-gray-900">Szlaki z naszego schroniska</h2>
            </div>

            <div className="grid gap-4 max-w-4xl mx-auto">
                {trails.map((trail, idx) => (
                    <div key={idx} className="flex items-center justify-between p-6 bg-gray-50 hover:bg-white hover:shadow-lg rounded-xl transition-all border border-gray-100 group">
                        <div className="flex items-center gap-4">
                            <div className={`w-4 h-4 rounded-full shadow-sm ring-2 ring-offset-2 ring-${trail.color}-500 bg-${trail.color}-500`}></div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-800 group-hover:text-yellow-600 transition-colors">{trail.name}</h3>
                                <p className="text-sm text-gray-500">Poziom: {trail.diff}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-gray-700 font-mono font-semibold bg-gray-200 px-3 py-1 rounded">
                            <FaHiking /> {trail.time}
                        </div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};
export default Trails;