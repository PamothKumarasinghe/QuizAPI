import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuizStore } from '../store';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { startQuiz, submitQuiz } from '../services/api';

export default function Quiz() {
  const { questions, setQuestions, currentQuestionIndex, nextQuestion, isFinished, playerName, setFinished } = useQuizStore();
  const navigate = useNavigate();
  
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch questions from API on load
  useEffect(() => {
    if (!playerName) {
      navigate('/');
      return;
    }
    
    const fetchQuestions = async () => {
      try {
        const res = await startQuiz();
        setQuestions(res.data);
      } catch (err) {
        console.error("Failed to load questions", err);
      } finally {
        setLoading(false);
      }
    };
    
    if (questions.length === 0 && !isFinished) {
      fetchQuestions();
    } else {
      setLoading(false);
    }
  }, [playerName, navigate]);

  useEffect(() => {
    if (isFinished) {
      navigate('/results');
    }
  }, [isFinished, navigate]);

  if (loading) {
    return <div className="p-8 text-center font-bold text-xl">Loading questions...</div>;
  }

  if (!questions || questions.length === 0) {
    return <div className="p-8 text-center font-bold text-xl">No questions available. Add some in the Admin panel!</div>;
  }

  if (!playerName || isFinished) return null;

  const currentQuestion = questions[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex) / questions.length) * 100;

  // We convert the index (0-3) to letter (A-D) to match backend schema
  const indexToOption = (idx) => String.fromCharCode(65 + idx);

  const handleSelect = (idx) => {
    if (isAnswered) return;
    setSelectedAnswer(idx);
    setIsAnswered(true);
    
    setUserAnswers(prev => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selectedOption: indexToOption(idx)
      }
    ]);
  };

  const handleNext = async () => {
    if (currentQuestionIndex >= questions.length - 1) {
      // It's the last question, submit to backend!
      try {
        const payload = {
          playerName: playerName,
          answers: userAnswers
        };
        const res = await submitQuiz(payload);
        setFinished(res.data.score); // .NET returns { score, totalQuestions }
      } catch (err) {
        console.error("Submission failed", err);
        alert("Failed to submit quiz. Ensure backend is running!");
      }
    } else {
      setSelectedAnswer(null);
      setIsAnswered(false);
      nextQuestion();
    }
  };

  const variants = {
    enter: { rotateY: 90, opacity: 0, scale: 0.9 },
    center: { rotateY: 0, opacity: 1, scale: 1 },
    exit: { rotateY: -90, opacity: 0, scale: 0.9 }
  };

  // Convert flat options from API (optionA, optionB, optionC, optionD) to array for map rendering
  const optionsArray = [currentQuestion.optionA, currentQuestion.optionB, currentQuestion.optionC, currentQuestion.optionD];

  return (
    <div className="flex-1 flex flex-col w-full max-w-3xl mx-auto p-4 md:p-8 perspective-1000">
      
      {/* Progress Bar */}
      <div className="w-full bg-memphis-white border-4 border-memphis-black h-8 mb-8 relative overflow-hidden neo-brutal">
        <div 
          className="h-full bg-memphis-green border-r-4 border-memphis-black transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center font-black text-sm uppercase">
          Question {currentQuestionIndex + 1} of {questions.length}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
          className="bg-memphis-white p-6 md:p-10 neo-brutal flex-1 flex flex-col relative"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute -top-5 -right-5 bg-memphis-yellow px-4 py-2 font-black text-xl border-4 border-memphis-black transform rotate-6">
            Q{currentQuestionIndex + 1}
          </div>

          <h2 className="heading text-3xl md:text-4xl font-black mb-8 mt-4">
            {currentQuestion.text}
          </h2>

          <div className="flex flex-col gap-4 flex-1 justify-center">
            {optionsArray.map((option, idx) => {
              const isSelected = idx === selectedAnswer;
              
              let btnClass = "bg-memphis-white text-memphis-black";
              let icon = null;

              if (isAnswered) {
                if (isSelected) {
                   // We don't know if it's correct yet until backend grades it, 
                   // so we just highlight what they picked in blue.
                  btnClass = "bg-memphis-blue text-memphis-white";
                  icon = <CheckCircle2 className="text-memphis-white" size={24} />;
                } else {
                  btnClass = "bg-memphis-bg opacity-50";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-5 text-xl font-bold border-4 border-memphis-black transition-all flex items-center justify-between ${
                    !isAnswered ? 'hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:bg-memphis-yellow cursor-pointer' : ''
                  } ${btnClass}`}
                >
                  <span className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center text-sm">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    {option}
                  </span>
                  {icon}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 flex justify-end"
            >
              <button 
                onClick={handleNext}
                className="bg-memphis-green text-memphis-black font-black uppercase px-8 py-4 text-xl neo-brutal flex items-center gap-2 group"
              >
                {currentQuestionIndex >= questions.length - 1 ? 'Finish & Submit' : 'Next'} 
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
