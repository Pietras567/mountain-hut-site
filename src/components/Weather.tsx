import React from 'react';
import SectionWrapper from './SectionWrapper';
import { FaTemperatureHigh, FaWind, FaCloudSun } from 'react-icons/fa';
import kamerkaLive from '../assets/kamerka-live.jpg';

const Weather: React.FC = () => {
    return (
        <SectionWrapper id="weather" className="bg-slate-900 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>

            <div className="grid md:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                        <FaCloudSun className="text-yellow-400" /> Aktualne Warunki
                    </h2>
                    <div className="bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700">
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <p className="text-slate-400">Dziś, 12:00</p>
                                <p className="text-6xl font-bold mt-2">-4°C</p>
                            </div>
                            <FaCloudSun className="text-6xl text-yellow-400" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-700/50 p-4 rounded-xl flex items-center gap-3">
                                <FaWind className="text-blue-400 text-2xl" />
                                <div>
                                    <p className="text-sm text-slate-400">Wiatr</p>
                                    <p className="font-bold">25 km/h (NW)</p>
                                </div>
                            </div>
                            <div className="bg-slate-700/50 p-4 rounded-xl flex items-center gap-3">
                                <FaTemperatureHigh className="text-red-400 text-2xl" />
                                <div>
                                    <p className="text-sm text-slate-400">Odczuwalna</p>
                                    <p className="font-bold">-12°C</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl text-yellow-200 text-sm">
                            <span className="font-bold">Komunikat GOPR:</span> Drugi stopień zagrożenia lawinowego. Zalecane posiadanie raków na wyższych partiach.
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-3xl font-bold mb-6">Widok z kamery</h2>
                    <div className="relative aspect-video rounded-2xl overflow-hidden border-4 border-slate-700 shadow-2xl group">
                        <img src={kamerkaLive} alt="Kamerka live" className="w-full h-full object-cover" />
                        <div className="absolute top-4 left-4 bg-red-600 text-white text-xs px-2 py-1 rounded animate-pulse">LIVE</div>
                        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-4">
                            <p className="text-sm font-mono">Cam_01: Taras Widokowy</p>
                        </div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};
export default Weather;