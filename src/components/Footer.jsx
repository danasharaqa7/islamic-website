import React from 'react';
import { FacebookIcon, InstagramIcon, TikTokIcon } from './Icons';
import logoSvg from '../assets/logo.svg';

export default function Footer() {
    return (
        <footer className="bg-dark-red text-beige py-12">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-right">
                    
                    <div className="flex flex-col items-center md:items-start">
                        <img src={logoSvg} alt="شعار الشركة الإسلامية" className="h-24 w-auto"/>
                        <p className="mt-4 text-sm text-beige/80 max-w-xs">
                            الشركة الرائدة في فلسطين في مجال تصنيع اللحوم الحلال والمواد الغذائية منذ عام 1989.
                        </p>
                    </div>

                    
                    <div>
                        <h3 className="text-lg font-bold text-gold mb-4">تواصل معنا</h3>
                        <p className="text-sm text-beige/80">فلسطين، طولكرم</p>
                        <p className="text-sm text-beige/80 mt-2">هاتف: +970 XXX XXXXXX</p>
                        <p className="text-sm text-beige/80 mt-2">بريد إلكتروني: info@al-islamia.ps</p>
                    </div>

                    
                    <div>
                        <h3 className="text-lg font-bold text-gold mb-4">تابعنا</h3>
                        <div className="flex justify-center md:justify-start space-x-6 space-x-reverse">
                            <a href="https://facebook.com/islameyah" target="_blank" rel="noopener noreferrer" className="text-beige bg-white/10 p-2 rounded-full hover:bg-gold hover:text-dark-red transition-colors duration-300"><FacebookIcon /></a>
                            <a href="https://instagram.com/islameyah" target="_blank" rel="noopener noreferrer" className="text-beige bg-white/10 p-2 rounded-full hover:bg-gold hover:text-dark-red transition-colors duration-300"><InstagramIcon /></a>
                            <a href="https://tiktok.com/@islameyah" target="_blank" rel="noopener noreferrer" className="text-beige bg-white/10 p-2 rounded-full hover:bg-gold hover:text-dark-red transition-colors duration-300"><TikTokIcon /></a>
                        </div>
                    </div>
                </div>
                
                <div className="border-t border-beige/20 mt-8 pt-6 text-center text-sm text-beige/60">
                     <p>© {new Date().getFullYear()} الشركة الإسلامية الفلسطينية للتنمية. جميع الحقوق محفوظة.</p>
                </div>
            </div>
        </footer>
    );
}