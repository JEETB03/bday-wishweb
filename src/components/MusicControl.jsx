import React, { useState, useEffect, useRef } from 'react';
import { Music, VolumeX } from 'lucide-react';

const MusicControl = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);

    useEffect(() => {
        // Try auto-play on mount (often blocked but worth a try)
        // Actually, effective autoplay usually requires user interaction first.
        // We'll rely on the GiftBox click to start audio if not started.
        // We can expose a method to start audio?
        // For now, standalone component.
        const audio = audioRef.current;
        if (audio) {
            audio.volume = 0.5;
        }
    }, []);

    const togglePlay = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(e => console.log("Audio play failed", e));
        }
        setIsPlaying(!isPlaying);
    };

    // Listen to external "start audio" events if we want global control, 
    // or just use this button. 
    // In the original, clicking gift box started audio.
    // We can attach a listener to 'click' on body one time?
    useEffect(() => {
        const startAudio = () => {
            if (!isPlaying && audioRef.current) {
                audioRef.current.play().then(() => setIsPlaying(true)).catch(() => { });
            }
            window.removeEventListener('click', startAudio);
        };
        window.addEventListener('click', startAudio);
        return () => window.removeEventListener('click', startAudio);
    }, []);

    return (
        <div className="fixed bottom-4 right-4 z-50">
            <button
                onClick={(e) => { e.stopPropagation(); togglePlay(); }}
                className="bg-white/10 backdrop-blur-md p-3 rounded-full hover:bg-white/20 transition-all border border-white/20 shadow-lg text-white"
            >
                {isPlaying ? <Music size={24} /> : <VolumeX size={24} />}
            </button>
            <audio ref={audioRef} src="/assets/audio.mp3" loop />
        </div>
    );
};

export default MusicControl;
