import React from 'react';
import { Link } from 'react-router-dom';

const DashboardPage: React.FC = () => {
  const reservations = [
    { id: 1, movie: 'Film 1', date: '2026-05-10', time: '20:00' },
    { id: 2, movie: 'Film 2', date: '2026-05-12', time: '18:00' },
  ];

  const tickets = [
    { id: 1, movie: 'Film 1', seat: 'A1', price: '10€' },
    { id: 2, movie: 'Film 2', seat: 'B2', price: '10€' },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="bg-red-600 p-4">
        <h1 className="text-3xl font-bold text-center">Dashboard</h1>
        <nav className="mt-4">
          <ul className="flex justify-center space-x-4">
            <li><Link to="/" className="text-white hover:text-gray-300">Accueil</Link></li>
            <li><Link to="/login" className="text-white hover:text-gray-300">Connexion</Link></li>
          </ul>
        </nav>
      </header>
      <main className="p-8">
        <h2 className="text-2xl font-semibold mb-6">Mes Réservations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {reservations.map((res) => (
            <div key={res.id} className="bg-gray-800 p-4 rounded-lg">
              <h3 className="text-xl font-bold">{res.movie}</h3>
              <p>Date: {res.date}</p>
              <p>Heure: {res.time}</p>
            </div>
          ))}
        </div>
        <h2 className="text-2xl font-semibold mb-6">Mes Billets</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="bg-gray-800 p-4 rounded-lg">
              <h3 className="text-xl font-bold">{ticket.movie}</h3>
              <p>Siège: {ticket.seat}</p>
              <p>Prix: {ticket.price}</p>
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

export default DashboardPage;