import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logoSvg from '../assets/logo.svg';

// ====================================================================
// المكونات الفرعية المعرفة في الخارج
// ====================================================================

const NewsSubPage = () => (
    <div>
        <h1 className="text-4xl text-center font-bold text-dark-red">أخبار الشركة</h1>
        <p className="text-center mt-4 text-lg text-dark-red/80">محتوى صفحة أخبار الشركة... تابعوا آخر مستجداتنا وفعالياتنا من هنا.</p>
    </div>
);

const ImageGallerySubPage = () => {
    const images = [
        "https://placehold.co/600x400/8B0000/F5F5DC?text=صورة+1", "https://placehold.co/600x400/D4AF37/F5F5DC?text=صورة+2",
        "https://placehold.co/600x400/8B0000/F5F5DC?text=صورة+3", "https://placehold.co/600x400/D4AF37/F5F5DC?text=صورة+4",
        "https://placehold.co/600x400/8B0000/F5F5DC?text=صورة+5", "https://placehold.co/600x400/D4AF37/F5F5DC?text=صورة+6",
    ];
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        return () => {
            setSelectedImage(null);
        };
    }, []);

    return (
        <div className="relative p-8 bg-white rounded-xl shadow-2xl border-4 border-dark-red/20">
             <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-beige p-3 rounded-full border-4 border-dark-red/20">
                 <img src={logoSvg} alt="شعار" className="h-20 w-20"/>
             </div>
            <h1 className="text-4xl text-center font-bold text-dark-red pt-8 mb-12">معرض الصور</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {images.map((img, i) => (
                    <motion.div 
                        key={i} 
                        onClick={() => setSelectedImage(img)} 
                        className="cursor-pointer overflow-hidden rounded-lg shadow-lg aspect-square"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                    >
                        <img src={img} alt={`Gallery image ${i + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedImage && (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }} 
                        onClick={() => setSelectedImage(null)} 
                        className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4"
                    >
                        <motion.img 
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            src={selectedImage} 
                            alt="Selected" 
                            className="max-w-[90%] max-h-[90%] rounded-lg shadow-2xl" 
                            onClick={(e) => e.stopPropagation()}
                        />
                        <motion.button 
                            onClick={() => setSelectedImage(null)} 
                            className="absolute top-6 right-6 text-white text-4xl" 
                            initial={{ scale: 0 }} 
                            animate={{ scale: 1 }} 
                            transition={{ delay: 0.2 }}
                        >×</motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const VideoGallerySubPage = () => {
    const allVideos = [ { id: 'Jn2f1QQxyqs', title: 'الاسلامية سميناها' }, { id: 'OdrYwWsiZtk', title: 'فيديو تعريفي بالشركة' }, { id: '3tmd-ClpJxA', title: 'جولة في مصانعنا' }, { id: 'LXb3EKWsInQ', title: 'مراقبة الجودة' }, { id: 'p6P-dVEK_Ms', title: 'قصة نجاحنا' }, ];
    const [mainVideo, setMainVideo] = useState(allVideos[0]);
    const playlistVideos = React.useMemo(() => allVideos.filter(v => v.id !== mainVideo.id), [mainVideo]);

    return (
        <div className="relative p-8 bg-white rounded-xl shadow-2xl border-4 border-dark-red/20">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-beige p-3 rounded-full border-4 border-dark-red/20"><img src={logoSvg} alt="شعار" className="h-20 w-20"/></div>
            <h1 className="text-4xl text-center font-bold text-dark-red pt-8 mb-12">معرض الفيديو</h1>
            <div className="mb-12">
                <div className="aspect-video w-full max-w-4xl mx-auto overflow-hidden rounded-lg shadow-2xl">
                    {/* ====================== هنا تم الإصلاح الرئيسي ====================== */}
                    <iframe 
                        src={`https://www.youtube.com/embed/${mainVideo.id}`} 
                        title={mainVideo.title} 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen 
                        className="w-full h-full">
                    </iframe>
                </div>
                <h2 className="text-2xl text-center font-bold text-dark-red mt-4">{mainVideo.title}</h2>
            </div>
            <h3 className="text-2xl font-bold text-dark-red mb-6 text-center">شاهد أيضاً</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {playlistVideos.map((video) => (
                    <div key={video.id} className="cursor-pointer group" onClick={() => setMainVideo(video)}>
                        <div className="aspect-video overflow-hidden rounded-md shadow-lg border-2 border-transparent group-hover:border-gold transition-all">
                            <img src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`} alt={video.title} className="w-full h-full object-cover" />
                        </div>
                        <h4 className="text-md font-medium text-dark-red mt-2 group-hover:text-gold transition-colors">{video.title}</h4>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- المكون الرئيسي للصفحة ---
export default function MediaCenterPage() {
    let { subPage } = useParams();
    if (!subPage) { subPage = 'news'; }
    let content;
    switch(subPage) {
        case 'news': content = <NewsSubPage />; break;
        case 'image-gallery': content = <ImageGallerySubPage />; break;
        case 'video-gallery': content = <VideoGallerySubPage />; break;
        default: content = <NewsSubPage />;
    }
    return ( <div className="bg-beige py-20 lg:py-32 min-h-screen"><div className="container mx-auto px-6">{content}</div></div> );
}