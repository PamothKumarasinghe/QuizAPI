import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuizStore } from '../store';
import { motion } from 'framer-motion';

export default function Start() {
  const [name, setName] = useState('');
  const setPlayerName = useQuizStore((state) => state.setPlayerName);
  const navigate = useNavigate();

  const handleStart = (e) => {
    e.preventDefault();
    if (name.trim()) {
      setPlayerName(name.trim());
      navigate('/quiz');
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-2xl mx-auto">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring', bounce: 0.4 }}
        className="bg-memphis-white p-8 md:p-12 w-full neo-brutal relative"
      >
        <div className="absolute -top-6 -left-6 w-12 h-12 bg-memphis-blue rounded-full border-4 border-memphis-black z-10" />
        <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-memphis-yellow border-4 border-memphis-black z-10 transform rotate-12" />

        <h1 className="heading text-5xl md:text-6xl font-black mb-2 uppercase text-center tracking-tighter">Ready to Quiz?</h1>
        <p className="text-center font-bold text-lg mb-8 text-memphis-black/70">Test your knowledge right now.</p>
        
        <form onSubmit={handleStart} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="playerName" className="font-bold text-xl uppercase">Enter your name:</label>
            <input
              id="playerName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-4 py-4 text-xl border-4 border-memphis-black bg-memphis-bg font-bold focus:outline-none focus:bg-white transition-colors"
              placeholder="e.g. Einstein"
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full py-4 text-2xl font-black bg-memphis-red text-memphis-white neo-brutal uppercase tracking-widest mt-4"
          >
            Start Game
          </button>
        </form>
      </motion.div>
    </div>
  );
}
