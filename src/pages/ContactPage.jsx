import React from 'react';

export default function ContactPage() {
    return (
        <section className="bg-beige py-20 lg:py-32 min-h-screen">
            <div className="container mx-auto px-6 text-center">
                <h1 className="text-4xl lg:text-6xl font-extrabold text-dark-red">تواصل معنا</h1>
                <p className="text-lg text-dark-red/80 mt-6 max-w-3xl mx-auto">
                    نحن هنا للإجابة على جميع استفساراتكم. يمكنكم التواصل معنا عبر المعلومات التالية أو ملء النموذج.
                </p>
                {/* يمكنك إضافة نموذج تواصل هنا لاحقًا */}
            </div>
        </section>
    );
}