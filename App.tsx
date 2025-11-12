import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PredictPage from './pages/PredictPage';
import ExplorePage from './pages/ExplorePage';

const App = () => {
  const [page, setPage] = useState('home');

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage />;
      case 'predict':
        return <PredictPage />;
      case 'explore':
        return <ExplorePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar setPage={setPage} currentPage={page} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
          <p className="font-bold text-green-600 text-lg mb-2">AgroVision</p>
          <p>&copy; {new Date().getFullYear()} AgroVision. Empowering Agriculture with AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
