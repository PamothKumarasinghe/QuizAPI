import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuizStore } from '../store';
import { motion } from 'framer-motion';
import { Trophy, RefreshCw } from 'lucide-react';
import { getHistory } from '../services/api';

export default function Results() {
  const { score, questions, playerName, isFinished, resetQuiz } = useQuizStore();
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!isFinished || !playerName) {
      navigate('/');
    } else {
      // Fetch leaderboard
      getHistory().then(res => setHistory(res.data)).catch(console.error);
    }
  }, [isFinished, playerName, navigate]);

  if (!isFinished) return null;

  const total = questions.length;
  const percentage = Math.round((score / total) * 100);
  
  let message = "Good effort!";
  let bgColor = "bg-memphis-yellow";
  
  if (percentage === 100) {
    message = "Perfect Score! Unstoppable!";
    bgColor = "bg-memphis-green";
  } else if (percentage >= 70) {
    message = "Great Job! You know your stuff.";
    bgColor = "bg-memphis-blue";
  } else if (percentage < 40) {
    message = "Better luck next time!";
    bgColor = "bg-memphis-red";
  }

  const handlePlayAgain = () => {
    resetQuiz();
    navigate('/');
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-2xl mx-auto py-12">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0, rotateZ: -5 }}
        animate={{ scale: 1, opacity: 1, rotateZ: 0 }}
        transition={{ type: 'spring', bounce: 0.5 }}
        className={`p-10 w-full neo-brutal relative text-center ${bgColor}`}
      >
        <div className="flex justify-center mb-6">
          <div className="bg-memphis-white p-4 rounded-full border-4 border-memphis-black">
            <Trophy size={64} className="text-memphis-yellow drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]" />
          </div>
        </div>

        <h1 className="heading text-4xl md:text-5xl font-black mb-2 uppercase text-memphis-white" style={{ textShadow: '3px 3px 0px #0F0F0F' }}>
          Quiz Complete!
        </h1>
        <p className="text-2xl font-bold bg-memphis-white text-memphis-black inline-block px-4 py-2 mt-4 border-4 border-memphis-black -rotate-2">
          {playerName}
        </p>

        <div className="my-10 bg-memphis-white border-4 border-memphis-black p-8 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
          <p className="text-xl font-bold uppercase mb-2">Final Score</p>
          <p className="text-7xl font-black heading tracking-tighter">
            {score} <span className="text-3xl text-gray-400">/ {total}</span>
          </p>
          <p className="text-xl font-bold mt-4 pt-4 border-t-4 border-memphis-black border-dashed">
            {message}
          </p>
        </div>

        <button 
          onClick={handlePlayAgain}
          className="w-full py-4 mb-8 text-2xl font-black bg-memphis-black text-memphis-white hover:bg-white hover:text-memphis-black transition-colors border-4 border-memphis-black uppercase flex items-center justify-center gap-3"
        >
          <RefreshCw size={24} /> Play Again
        </button>
        
        {history.length > 0 && (
          <div className="bg-memphis-white border-4 border-memphis-black p-4 text-left">
             <h2 className="font-black uppercase mb-4 text-xl">Recent Players</h2>
             <ul className="flex flex-col gap-2">
               {history.map((h, i) => (
                 <li key={h.id} className="flex justify-between font-bold border-b-2 border-dashed border-gray-300 pb-1">
                   <span>{i+1}. {h.playerName}</span>
                   <span>{h.score} pts</span>
                 </li>
               ))}
             </ul>
          </div>
        )}
      </motion.div>
    </div>
  );
}
