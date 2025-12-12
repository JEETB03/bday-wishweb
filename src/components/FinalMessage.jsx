import React from 'react';
import { motion } from 'framer-motion';

const FinalMessage = ({ onReplay, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="fixed inset-0 flex items-center justify-center z-50 bg-black/80 backdrop-blur-md p-4"
    >
      <div className="bg-white/10 border border-white/20 p-8 rounded-2xl max-w-2xl text-center shadow-[0_0_50px_rgba(255,255,255,0.2)] relative">
        <button
          className="absolute top-4 right-4 text-white hover:text-red-400 transition-colors"
          onClick={onClose}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 font-serif"
        >
          Happy Birthday Riya! 🎂
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-xl md:text-3xl text-gray-200 leading-relaxed mb-6 font-handwriting"
        >
          To the coolest cousin ever! May your day be as amazing as you are. Keep shining and smiling!
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-lg text-pink-400 mb-8"
        >
          - With love, Bhai ❤️
        </motion.p>

        <div className="flex gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="px-6 py-3 bg-white/20 rounded-full text-white font-bold hover:bg-white/30 transition-all"
          >
            View Gallery
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onReplay}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-bold shadow-lg hover:shadow-pink-500/50 transition-all"
          >
            Replay Memories
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default FinalMessage;
