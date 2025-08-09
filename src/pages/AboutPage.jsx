import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

// --- تعريف المكونات الفرعية في الخارج ---

const WhoWeAreSubPage = () => (
    <div>
        <h1 className="text-4xl text-center font-bold text-dark-red">من نحن</h1>
        <p className="text-center mt-4 text-lg text-dark-red/80">محتوى صفحة من نحن... نقدم لكم أجود أنواع اللحوم المصنعة منذ عام 1989، ملتزمين بأعلى معايير الجودة والحلال.</p>
    </div>
);

const BoardMembersSubPage = () => (
    <div>
        <h1 className="text-4xl text-center font-bold text-dark-red">أعضاء مجلس الإدارة</h1>
        <p className="text-center mt-4 text-lg text-dark-red/80">محتوى صفحة أعضاء مجلس الإدارة... يتكون مجلس إدارتنا من نخبة من الخبراء في مجال الصناعات الغذائية.</p>
    </div>
);

const ValueRating = ({ label }) => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-dark-red/10">
            <h3 className="text-xl font-bold text-dark-red mb-4 text-right">{label}</h3>
            <div className="flex items-center justify-end space-x-2 space-x-reverse">
                {[...Array(5)].map((_, index) => {
                    const ratingValue = index + 1;
                    return (
                        <div key={index} className="cursor-pointer" onMouseEnter={() => setHoverRating(ratingValue)} onMouseLeave={() => setHoverRating(0)} onClick={() => setRating(ratingValue)}>
                            <div className={`w-8 h-8 rounded-full transition-colors duration-200 ${ ratingValue <= (hoverRating || rating) ? 'bg-gold' : 'bg-dark-red/20' }`}></div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const OurValuesSubPage = () => {
    const valuesToRate = ["الجودة الفائقة", "الابتكار والتطوير", "الثقة والأمانة"];

    return (
        <div>
            <div className="text-center">
                <h1 className="text-4xl lg:text-6xl font-extrabold text-dark-red">قيمنا في ميزانكم</h1>
                <p className="text-lg text-dark-red/80 mt-6 max-w-3xl mx-auto">شاركنا تقييمك للقيم التي نلتزم بها. رأيك يهمنا ويساعدنا على التطور.</p>
            </div>
            
            <div className="mt-20 max-w-2xl mx-auto space-y-8">
                {valuesToRate.map((value, index) => (
                    <motion.div key={index} initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}>
                        <ValueRating label={value} />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};


// --- المكون الرئيسي للصفحة ---

export default function AboutPage() {
    let { subPage } = useParams();
    if (!subPage) {
        subPage = 'who-we-are'; // الصفحة الافتراضية
    }

    let content;
    switch(subPage) {
        case 'who-we-are': 
            content = <WhoWeAreSubPage />;
            break;
        case 'board-members': 
            content = <BoardMembersSubPage />;
            break;
        case 'our-values': 
            content = <OurValuesSubPage />;
            break;
        default: 
            content = <WhoWeAreSubPage />;
    }

    return (
        <div className="bg-beige py-20 lg:py-32 min-h-screen">
            <div className="container mx-auto px-6">
                {content}
            </div>
        </div>
    );
}