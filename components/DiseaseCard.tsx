import React from 'react';
import type { Disease } from '../types';

interface DiseaseCardProps {
  disease: Disease;
  onLearnMore: (disease: Disease) => void;
}

const DiseaseCard: React.FC<DiseaseCardProps> = ({ disease, onLearnMore }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:scale-105 transition-transform duration-300">
    <img className="h-56 w-full object-cover" src={disease.imageUrl} alt={disease.name} />
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-xl font-semibold text-gray-900">{disease.name}</h3>
      <p className="mt-2 text-base text-gray-600 flex-grow">{disease.description}</p>
      <div className="mt-4">
        <button
          onClick={() => onLearnMore(disease)}
          className="w-full text-green-600 bg-green-50 hover:bg-green-100 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-colors"
        >
          Learn More
        </button>
      </div>
    </div>
  </div>
);

export default DiseaseCard;
