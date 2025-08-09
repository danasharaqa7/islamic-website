import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ImageSlider = () => {
    const images = useMemo(() => [
        '/slider-images/First6.jpg',
        '/slider-images/First1.jpg',
        '/slider-images/First4.jpg',
        '/slider-images/First5.jpg',
        '/slider-images/First8.jpg',
        '/slider-images/First9.jpg',
        '/slider-images/First11.jpg',
        '/slider-images/First14.jpg',
    ], []);

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000);
        return () => clearTimeout(timer);
    }, [currentIndex, images.length]);

    return (
        <div className="absolute inset-0 z-0">
            <AnimatePresence>
                <motion.img
                    key={currentIndex}
                    src={images[currentIndex]}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="w-full h-full object-cover absolute inset-0"
                    alt="Slider Image"
                />
            </AnimatePresence>
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-2 space-x-reverse">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            currentIndex === index ? 'bg-gold' : 'bg-white/50 hover:bg-white'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default function HomePage() {
    return (
        <section id="home" className="relative w-full h-[calc(100vh-140px)] text-beige overflow-hidden bg-dark-red">
            <ImageSlider />
        </section>
    );
}