import React, { useState } from 'react';
import { tomatoDiseases } from '../data/diseases';
import DiseaseCard from '../components/DiseaseCard';
import Modal from '../components/Modal';
import type { Disease } from '../types';
import { PreventionIcon, TreatmentIcon } from '../components/Icons';


const HomePage = () => {
  const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLearnMore = (disease: Disease) => {
    setSelectedDisease(disease);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDisease(null);
  };

  return (
    <>
      <div className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block">Identify Tomato Diseases</span>
                  <span className="block text-green-600">with AgroVision</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Empowering farmers with AI-driven insights. Upload a photo of a tomato leaf to get instant disease detection and protect your crops.
                </p>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full" src="https://agroreality.com/wp-content/uploads/2025/04/Commercial-Tomato-Farm-Photo.jpg" alt="Tomato field" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Common Tomato Leaf Diseases</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tomatoDiseases.map(disease => (
            <DiseaseCard key={disease.name} disease={disease} onLearnMore={handleLearnMore} />
          ))}
        </div>
      </div>
      
      {selectedDisease && (
         <Modal isOpen={isModalOpen} onClose={closeModal} title={selectedDisease.name}>
            <img src={selectedDisease.imageUrl} alt={selectedDisease.name} className="w-full h-64 object-cover rounded-md mb-4"/>
            <p className="text-gray-600 mb-6">{selectedDisease.description}</p>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-2">
                  <PreventionIcon />
                  <span className="ml-2">Prevention</span>
                </h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  {selectedDisease.prevention.map((tip, index) => <li key={index}>{tip}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-2">
                  <TreatmentIcon />
                  <span className="ml-2">Treatment & Management</span>
                </h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  {selectedDisease.treatment.map((tip, index) => <li key={index}>{tip}</li>)}
                </ul>
              </div>
            </div>
         </Modal>
      )}
    </>
  );
};

export default HomePage;
