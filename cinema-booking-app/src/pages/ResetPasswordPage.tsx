import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ResetPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique de réinitialisation
    console.log('Reset password for:', email);
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Réinitialiser le mot de passe</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 bg-gray-700 text-white rounded"
              required
            />
          </div>
          <button type="submit" className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700">Envoyer</button>
        </form>
        <div className="mt-4 text-center">
          <Link to="/login" className="text-red-400 hover:text-red-300">Retour à la connexion</Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;