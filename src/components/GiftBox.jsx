import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const GiftBox = ({ onOpen }) => {
    const [clicks, setClicks] = useState(0);
    const requiredClicks = 5;

    const handleClick = (e) => {
        // Confetti burst on click
        const rect = e.target.getBoundingClientRect();
        confetti({
            particleCount: 20,
            spread: 60,
            origin: {
                x: (rect.left + rect.width / 2) / window.innerWidth,
                y: (rect.top + rect.height / 2) / window.innerHeight
            },
            colors: ['#FFC0CB', '#FFD700', '#FFFFFF']
        });

        if (clicks + 1 >= requiredClicks) {
            onOpen();
        } else {
            setClicks(c => c + 1);
        }
    };

    const shakeVariants = {
        hover: { scale: 1.05, rotate: [0, -5, 5, -5, 0], transition: { duration: 0.5, repeat: Infinity } },
        tap: { scale: 0.95, rotate: [0, -10, 10, -10, 0], transition: { duration: 0.2 } }
    };

    return (
        <div className="flex flex-col items-center justify-center h-full z-10 relative">
            <motion.div
                className="relative w-48 h-48 cursor-pointer"
                variants={shakeVariants}
                whileHover="hover"
                whileTap="tap"
                onClick={handleClick}
            >
                {/* Lid */}
                <div className="absolute top-0 left-0 w-full h-12 bg-red-600 rounded-t-lg shadow-lg z-20 border-b-4 border-red-800">
                    <div className="absolute left-1/2 -translate-x-1/2 w-8 h-full bg-yellow-400"></div>
                </div>
                {/* Box */}
                <div className="absolute top-12 left-0 w-full h-36 bg-red-500 rounded-b-lg shadow-xl z-10 flex justify-center">
                    <div className="w-8 h-full bg-yellow-400"></div>
                </div>
                {/* Bow/Ribbon */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-8 bg-red-600 rounded-full z-10 shadow-md"></div>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-8 bg-red-600 rounded-full z-10 shadow-md transform rotate-90"></div>
            </motion.div>

            <motion.p
                className="mt-8 text-2xl font-bold text-white font-serif drop-shadow-lg"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                {requiredClicks - clicks <= 1 ? "Open it! 🎁" : "Tap to open! 👇"}
            </motion.p>
        </div>
    );
};

export default GiftBox;
