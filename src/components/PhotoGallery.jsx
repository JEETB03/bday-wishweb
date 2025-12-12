import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
    "IMG-20240204-WA0037.jpg", "IMG-20241103-WA0226.jpg", "IMG-20250809-WA0019.jpg",
    "IMG-20250809-WA0023.jpg", "IMG-20250809-WA0088.jpg", "IMG-20250809-WA0105.jpg",
    "IMG-20250929-WA0031.jpg", "IMG-20250929-WA0040.jpg", "IMG-20251023-WA0441.jpg",
    "IMG-20251202-WA0113.jpg", "IMG-20251202-WA0116.jpg", "IMG-20251202-WA0122.jpg",
    "IMG-20251202-WA0123.jpg", "IMG-20251202-WA0124.jpg", "IMG-20251202-WA0125.jpg",
    "IMG-20251202-WA0126.jpg", "IMG-20251202-WA0127.jpg", "IMG-20251202-WA0128.jpg",
    "IMG-20251202-WA0129.jpg", "IMG-20251202-WA0130.jpg", "IMG-20251202-WA0131.jpg",
    "IMG-20251202-WA0140.jpg", "IMG-20251202-WA0141.jpg"
];

const quotes = [
    "Happy Birthday Riya! 🎉", "Stay awesome! ✨", "Memories forever 💖",
    "Smile always! 😊", "You're the best! 🌟", "Party time! 🎈",
    "Shine bright! 💫", "Lots of love ❤️", "Enjoy your day! 🎂",
    "Coolest cousin! 😎", "Making memories 📸", "So much fun! 🥳",
    "Cheers to you! 🥂", "Dream big! 🌈", "Stay happy! 😄",
    "Wonderful times 🌸", "Best vibes only ✌️", "Keep glowing ✨",
    "To many more! 🎊", "Celebrate! 🎁", "Happiness! 🥰",
    "Love you! 💕", "Best day ever! 🌞"
];

const PhotoGallery = ({ onComplete }) => {
    const [visibleCount, setVisibleCount] = useState(0);
    const [selectedPhoto, setSelectedPhoto] = useState(null);
    const completionCalled = useRef(false);

    useEffect(() => {
        if (visibleCount < images.length) {
            const timeout = setTimeout(() => {
                setVisibleCount(prev => prev + 1);
            }, 600); // Time per photo to appear
            return () => clearTimeout(timeout);
        } else {
            if (!completionCalled.current) {
                completionCalled.current = true;
                setTimeout(onComplete, 1500); // Wait a bit after last photo
            }
        }
    }, [visibleCount, onComplete]);

    return (
        <div className="absolute inset-0 overflow-y-auto overflow-x-hidden pt-20 pb-20 pointer-events-auto no-scrollbar">
            <div className="min-h-full w-full relative">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 p-4 md:p-8">
                    {images.map((img, index) => (
                        <PhotoItem
                            key={index}
                            index={index}
                            image={img}
                            quote={quotes[index % quotes.length]}
                            isVisible={index < visibleCount}
                            onSelect={() => setSelectedPhoto({ img, quote: quotes[index % quotes.length] })}
                        />
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedPhoto && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                        onClick={() => setSelectedPhoto(null)}
                    >
                        <motion.div
                            layoutId={`photo-${selectedPhoto.img}`}
                            className="bg-white p-4 pb-12 shadow-2xl transform rotate-0 max-w-lg w-full rounded-sm"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img src={`/assets/${selectedPhoto.img}`} alt="Large Memory" className="w-full h-auto shadow-inner" />
                            <p className="mt-4 text-center font-handwriting text-2xl text-gray-800">{selectedPhoto.quote}</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const PhotoItem = ({ index, image, quote, isVisible, onSelect }) => {
    // Random rotation for the final resting place
    const rotate = (index % 5 - 2) * 3;
    const yOffset = (index % 3) * 20;

    return (
        <motion.div
            // "Deal" animation: starts from bottom center (simulated with large Y offset and scale 0)
            initial={{ opacity: 0, y: 500, scale: 0.5, rotate: 0 }}
            animate={isVisible ? { opacity: 1, y: 0, scale: 1, rotate: rotate } : {}}
            transition={{
                type: "spring",
                stiffness: 60,
                damping: 12,
                mass: 1.2
            }}
            className="relative group cursor-pointer"
            style={{ marginTop: `${yOffset}px` }}
            onClick={isVisible ? onSelect : undefined}
        >
            {/* String visual only appears when visible? Or let it fade in with the card */}
            <div className="absolute -top-32 left-1/2 w-0.5 h-32 bg-white/30 -z-10 origin-bottom group-hover:bg-white/50 transition-colors"></div>

            <div className={`bg-white p-3 pb-8 shadow-lg transform transition-transform duration-300 ${isVisible ? 'hover:scale-110 hover:z-20 hover:rotate-0' : ''}`}>
                <img src={`/assets/${image}`} alt="Memory" className="w-full aspect-[3/4] object-cover bg-gray-100" />
                <div className="mt-2 text-center">
                    <p className="text-gray-800 font-handwriting text-xl truncate px-2 font-bold">{quote}</p>
                </div>
            </div>
        </motion.div>
    );
};

export default PhotoGallery;
