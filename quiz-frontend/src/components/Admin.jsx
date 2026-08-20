import { useState } from 'react';
import { useQuizStore } from '../store';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { addQuestion } from '../services/api';

export default function Admin() {
  const [text, setText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswerIndex, setCorrectAnswerIndex] = useState(0);

  const handleOptionChange = (index, val) => {
    const newOptions = [...options];
    newOptions[index] = val;
    setOptions(newOptions);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!text.trim() || options.some(opt => !opt.trim())) {
      alert("Please fill all fields");
      return;
    }
    
    try {
      await addQuestion({
        text,
        optionA: options[0],
        optionB: options[1],
        optionC: options[2],
        optionD: options[3],
        correctOption: String.fromCharCode(65 + correctAnswerIndex), // A, B, C, or D
        category: "General",
        difficulty: "Medium"
      });
      
      alert("Question added successfully!");
      // Reset
      setText('');
      setOptions(['', '', '', '']);
      setCorrectAnswerIndex(0);
    } catch (error) {
      console.error(error);
      alert("Failed to add question.");
    }
  };

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto p-4 md:p-8 flex flex-col gap-8">
      
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-memphis-white p-6 md:p-8 neo-brutal"
      >
        <h2 className="heading text-3xl font-black mb-6 uppercase flex items-center gap-3">
          <div className="bg-memphis-blue text-memphis-black p-2 border-2 border-memphis-black">
            <Plus size={24} />
          </div>
          Add New Question
        </h2>

        <form onSubmit={handleAdd} className="flex flex-col gap-6">
          <div>
            <label className="font-bold uppercase text-sm block mb-2">Question Text</label>
            <input 
              type="text" 
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full p-3 border-4 border-memphis-black focus:outline-none focus:bg-memphis-yellow/20 text-lg font-bold"
              placeholder="What is the answer to life, the universe, and everything?"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {options.map((opt, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <input 
                  type="radio" 
                  name="correctAnswer" 
                  checked={correctAnswerIndex === idx}
                  onChange={() => setCorrectAnswerIndex(idx)}
                  className="w-6 h-6 border-4 border-memphis-black accent-memphis-red"
                />
                <input 
                  type="text" 
                  value={opt}
                  onChange={(e) => handleOptionChange(idx, e.target.value)}
                  className="w-full p-2 border-4 border-memphis-black focus:outline-none font-bold"
                  placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                />
              </div>
            ))}
          </div>

          <button type="submit" className="self-start py-3 px-8 bg-memphis-green text-memphis-black font-black uppercase neo-brutal mt-2">
            Save Question
          </button>
        </form>
      </motion.div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="heading text-3xl font-black mb-6 uppercase bg-memphis-yellow inline-block px-4 py-1 border-4 border-memphis-black -rotate-1">
          Existing Questions
        </h2>
        
        <div className="flex flex-col gap-4">
            <p className="p-8 border-4 border-memphis-black border-dashed text-center font-bold text-gray-500">
              TODO: Implement existing questions list (waiting on GET /admin/questions endpoint on backend).
            </p>
        </div>
      </motion.div>

    </div>
  );
}
