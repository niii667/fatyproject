import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const movies = [
    {
      id: 1,
      title: 'Film 1',
      description: 'Description du film 1.',
      poster: 'https://via.placeholder.com/300x450?text=Film+1',
    },
    {
      id: 2,
      title: 'Film 2',
      description: 'Description du film 2.',
      poster: 'https://via.placeholder.com/300x450?text=Film+2',
    },
    {
      id: 3,
      title: 'Film 3',
      description: 'Description du film 3.',
      poster: 'https://via.placeholder.com/300x450?text=Film+3',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="bg-red-600 p-4">
        <h1 className="text-3xl font-bold text-center">Cinema Booking App</h1>
        <nav className="mt-4">
          <ul className="flex justify-center space-x-4">
            <li><Link to="/" className="text-white hover:text-gray-300">Accueil</Link></li>
            <li><Link to="/login" className="text-white hover:text-gray-300">Connexion</Link></li>
            <li><Link to="/dashboard" className="text-white hover:text-gray-300">Dashboard</Link></li>
          </ul>
        </nav>
      </header>
      <main className="p-8">
        <h2 className="text-2xl font-semibold mb-6 text-center">Films à l'affiche</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="bg-gray-800 p-4 rounded-lg">
              <img src={movie.poster} alt={movie.title} className="w-full h-64 object-cover mb-4" />
              <h3 className="text-xl font-bold mb-2">{movie.title}</h3>
              <p className="mb-4">{movie.description}</p>
              <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">Réserver</button>
            </div>
          ))}
        </div>
      </main>
      <footer className="bg-gray-900 p-4 text-center">
        <p>&copy; 2026 Cinema Booking App</p>
      </footer>
    </div>
  );
};

export default LandingPage;