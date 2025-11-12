import React, { useState } from 'react';
// Simplified example using a hypothetical Map component


const regions = [
    { id: 'AndhraPradesh', name: 'Andhra Pradesh', path: "M250 280 L230 290 L250 300 L270 290 Z", labelCoords: { x: 250, y: 285 }, description: "Leads the country in tomato production, especially in the Chittoor and Kurnool districts." },
    { id: 'MadhyaPradesh', name: 'Madhya Pradesh', path: "M210 180 L185 195 L210 210 L235 195 Z", labelCoords: { x: 210, y: 195 }, description: "A significant contributor with cultivation widespread across the state." },
    { id: 'Karnataka', name: 'Karnataka', path: "M200 320 L182 330 L200 340 L218 330 Z", labelCoords: { x: 200, y: 330 }, description: "Known for its high yields, particularly in the Kolar district, a major tomato hub." },
    { id: 'Gujarat', name: 'Gujarat', path: "M130 170 L110 180 L130 190 L150 180 Z", labelCoords: { x: 130, y: 180 }, description: "A major player in the tomato market with significant cultivation areas." },
    { id: 'Odisha', name: 'Odisha', path: "M290 220 L272 230 L290 240 L308 230 Z", labelCoords: { x: 290, y: 230 }, description: "An important tomato-growing state in Eastern India." },
    { id: 'WestBengal', name: 'West Bengal', path: "M330 180 L315 190 L330 200 L345 190 Z", labelCoords: { x: 330, y: 190 }, description: "Contributes significantly to the national tomato output." },
];

const ExplorePage = () => {
    const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900">Tomato Cultivation in India</h1>
                <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500">
                    India is the second-largest producer of tomatoes in the world. Hover over the map to explore major tomato-growing regions.
                </p>
            </div>
            <div className="mt-10 flex flex-col lg:flex-row items-center justify-center gap-12">
                <div className="w-full lg:w-1/2 p-4">
                    <svg viewBox="0 0 400 450" xmlns="http://www.w3.org/2000/svg">
                        <path d="M200 0 L150 50 L100 100 L50 150 L100 200 L150 250 L200 300 L250 250 L300 200 L350 150 L300 100 L250 50 Z" fill="#E5E7EB" stroke="#9CA3AF"/>
                        {regions.map(region => (
                            <g key={region.id} onMouseEnter={() => setHoveredRegion(region.name)} onMouseLeave={() => setHoveredRegion(null)}>
                                <path d={region.path} className="map-region" />
                                <text x={region.labelCoords.x} y={region.labelCoords.y} className="map-label">
                                    {region.id.substring(0,2).toUpperCase()}
                                </text>
                            </g>
                        ))}
                    </svg>
                </div>
                <div className="w-full lg:w-1/2">
                    <div className="bg-white p-6 rounded-lg shadow-md min-h-[300px]">
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">
                            {hoveredRegion ? `Region: ${hoveredRegion}` : "Key Regions"}
                        </h2>
                        {hoveredRegion ? (
                             <p className="text-gray-600 text-lg">
                                {regions.find(r => r.name === hoveredRegion)?.description}
                            </p>
                        ) : (
                            <ul className="space-y-3">
                                {regions.map(region => (
                                     <li key={region.id}>
                                        <strong className="text-green-700">{region.name}:</strong>
                                        <span className="text-gray-600 ml-2">{region.description}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExplorePage;
