import React from 'react';

export default function CareersPage() {
    return (
        <section className="bg-beige py-20 lg:py-32 min-h-screen">
            <div className="container mx-auto px-6 text-center">
                <h1 className="text-4xl lg:text-6xl font-extrabold text-dark-red">الوظائف</h1>
                 <p className="text-lg text-dark-red/80 mt-6 max-w-3xl mx-auto">
                    نحن نؤمن بأن فريق عملنا هو سر نجاحنا. إذا كنت تبحث عن بيئة عمل محفزة وفرص للتطور، انضم إلينا.
                    <br/><br/>
                    (حاليًا لا توجد شواغر. يرجى المتابعة لاحقًا)
                </p>
            </div>
        </section>
    );
}