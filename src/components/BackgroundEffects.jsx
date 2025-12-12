import React, { useEffect, useRef } from 'react';

const BackgroundEffects = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const stars = [];
        const numStars = 200;

        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1.5,
                alpha: Math.random(),
                speed: Math.random() * 0.5
            });
        }

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'white';

            stars.forEach(star => {
                ctx.beginPath();
                ctx.globalAlpha = star.alpha;
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fill();

                // Twinkle
                star.alpha += (Math.random() - 0.5) * 0.05;
                if (star.alpha < 0) star.alpha = 0;
                if (star.alpha > 1) star.alpha = 1;
            });
            requestAnimationFrame(draw);
        };

        draw();

        // Shooting stars
        const createShootingStar = () => {
            const star = document.createElement('div');
            star.className = 'absolute w-1 h-1 bg-white rounded-full shadow-[0_0_10px_#fff] animate-shooting-star';
            star.style.top = `${Math.random() * height / 2}px`;
            star.style.left = `${Math.random() * width}px`;
            const angle = Math.random() * 45 - 22.5;
            star.style.transform = `rotate(${angle}deg)`;

            // We'll append to a container in the DOM or using React state? 
            // Direct DOM manipulation for temporary particles is often more performant than React re-renders.
            // But let's stick to React way if possible or use a ref container.
            // Actually, CSS animation based shooting stars can be done purely in CSS or appended to a ref.
        };

        // Parallax
        const handleMouseMove = (e) => {
            const x = (e.clientX / width) * 20;
            const y = (e.clientY / height) * 20;
            canvas.style.transform = `translate(-${x}px, -${y}px)`;
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        });

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none -z-10 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
            <canvas ref={canvasRef} className="absolute inset-0" />
            {/* CSS-based shooting stars could go here */}
        </div>
    );
};

export default BackgroundEffects;
