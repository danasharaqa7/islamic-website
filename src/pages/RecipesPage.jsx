import React from 'react';

export default function RecipesPage() {
    return (
        <section className="bg-beige py-20 lg:py-32 min-h-screen">
            <div className="container mx-auto px-6 text-center">
                <h1 className="text-4xl lg:text-6xl font-extrabold text-dark-red">كتاب الوصفات</h1>
                <p className="text-lg text-dark-red/80 mt-6 max-w-3xl mx-auto">
                    نعمل حاليًا على إعداد مجموعة من أشهى الوصفات باستخدام منتجاتنا.
                    <br/>
                    <strong className="text-gold">تابعونا قريبًا!</strong>
                </p>
            </div>
        </section>
    );
}