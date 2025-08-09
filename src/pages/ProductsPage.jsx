import React, { Suspense, useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three'; 
import { Environment, useTexture, Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';

// --- استيراد صور المنتجات ---
import doneImage2 from '../images/catalog/done2.jpg';
import doneImage3 from '../images/catalog/done3.jpg';
import doneImage4 from '../images/catalog/done4.jpg';
import doneImage5 from '../images/catalog/done5.jpg';
import doneImage7 from '../images/catalog/done7.jpg';
import doneImage8 from '../images/catalog/done8.jpg';
import doneImage9 from '../images/catalog/done9.jpg';
import doneImage11 from '../images/catalog/done11.jpg';
import doneImage12 from '../images/catalog/done12.jpg';
import doneImage13 from '../images/catalog/done13.jpg';
import doneImage14 from '../images/catalog/done14.jpg';
import doneImage15 from '../images/catalog/done15.jpg';
import doneImage16 from '../images/catalog/done16.jpg';

// --- مكونات المعرض ---

const CatalogLoader = () => (
    <Html center>
        <div className="text-dark-red flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-t-gold border-dark-red/20 rounded-full animate-spin"></div>
            <p className="mt-4 font-medium">جاري تحميل المنتجات...</p>
        </div>
    </Html>
);

function Card({ product, position }) {
    const groupRef = useRef();
    const [hovered, setHovered] = useState(false);
    const texture = useTexture(product.image);

    useFrame((state) => {
        const targetScale = hovered ? 1.1 : 1;
        if(groupRef.current) {
            groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
            groupRef.current.lookAt(state.camera.position);
        }
    });

    return (
        <group ref={groupRef} position={position}>
            <mesh onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
                <planeGeometry args={[4, 6]} />
                <meshPhysicalMaterial map={texture} side={THREE.DoubleSide} transparent roughness={0.1} metalness={0.2} />
            </mesh>
        </group>
    );
}

function CircularGallery({ products, activeIndex, radius = 10 }) {
    const groupRef = useRef();
    const count = products.length;
    
    const cards = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const x = radius * Math.sin(angle);
            const z = radius * Math.cos(angle);
            temp.push({ position: [x, 0, z], product: products[i] });
        }
        return temp;
    }, [count, radius, products]);

    useFrame(() => {
        if(groupRef.current){
            const targetRotation = - (activeIndex / count) * Math.PI * 2;
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation, 0.05);
        }
    });

    return (
        <group ref={groupRef} position={[0, -1, 0]}>
            {cards.map((card, i) => <Card key={i} {...card} />)}
        </group>
    );
}

// --- المكون الرئيسي للصفحة ---

export default function ProductsPage() {
    const products = [
        { name: "مرتديلا دجاج فاخرة", image: doneImage2, description: "مصنوعة من صدور الدجاج الصافية، مثالية لوجبات الفطور والساندويتشات الخفيفة." },
        { name: "مرتديلا بقري فاخرة", image: doneImage3, description: "قطع اللحم البقري الطازج تمنحها نكهة غنية ومذاقاً لا يقاوم." },
        { name: "صدر حبش مدخن", image: doneImage4, description: "شرائح صدر الحبش المدخن بعناية، مثالية للسلطات والساندويتشات الصحية." },
        { name: "نقانق دجاج", image: doneImage5, description: "نقانق محضرة من لحم الدجاج الصافي، شهية وسريعة التحضير." },
        { name: "لانشون لحم بقري", image: doneImage7, description: "الخيار الكلاسيكي للساندويتشات السريعة واللذيذة." },
        { name: "لانشون دجاج", image: doneImage8, description: "لانشون خفيف وشهي من لحم الدجاج الصافي." },
        { name: "مرتديلا بقري بالبهارات", image: doneImage9, description: "مزيج فريد من اللحم البقري والبهارات الشرقية الأصيلة." },
        { name: "مرتديلا دجاج بالزيتون", image: doneImage11, description: "قطع الزيتون الأخضر الطازج تضيف نكهة متوسطية رائعة لمرتديلا الدجاج." },
        { name: "بسطرما بقري مدخن", image: doneImage12, description: "شرائح البسطرما الشهية، محضرة من أجود أنواع اللحم البقري المدخن." },
        { name: "برجر بقري مجمد", image: doneImage13, description: "أقراص برجر شهية محضرة من لحم بقري 100% وجاهزة للشوي." },
        { name: "كباب بقري مجمد", image: doneImage14, description: "أسياخ الكباب المتبلة على الطريقة التقليدية، جاهزة للشوي." },
        { name: "تشكيلة مرتديلا", image: doneImage15, description: "مجموعة متنوعة من أفضل أنواع المرتديلا في عبوة واحدة." },
        { name: "مرتديلا بقري حار", image: doneImage16, description: "لمسة من الفلفل الحار لعشاق المذاق القوي والمميز." },
    ];
    
    const [activeIndex, setActiveIndex] = useState(0);

    const handleNext = () => setActiveIndex((prev) => (prev + 1) % products.length);
    const handlePrev = () => setActiveIndex((prev) => (prev - 1 + products.length) % products.length);

    return(
        <section id="products-gallery" className="relative py-20 lg:py-32 bg-beige min-h-screen">
            <div className="container mx-auto px-6 h-full flex flex-col">
                <div className="text-center mb-10">
                    <h1 className="text-4xl lg:text-6xl font-extrabold text-dark-red">استكشف منتجاتنا</h1>
                    <p className="text-lg text-dark-red/80 mt-4 max-w-3xl mx-auto">استخدم الأزرار لتصفح تشكيلتنا المميزة.</p>
                </div>
                
                <div className="flex-grow h-[50vh] relative">
                    <Canvas camera={{ position: [0, 0, 18], fov: 35 }}>
                        <Suspense fallback={<CatalogLoader />}>
                            <ambientLight intensity={1.5} />
                            <Environment preset="city" />
                            <CircularGallery products={products} activeIndex={activeIndex} />
                        </Suspense>
                    </Canvas>
                </div>
                
                 <div className="flex justify-center items-center mt-8 space-x-4 space-x-reverse z-10">
                     <button onClick={handlePrev} className="bg-dark-red text-beige font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-gold hover:text-dark-red transition-all duration-300">السابق</button>
                     <button onClick={handleNext} className="bg-dark-red text-beige font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-gold hover:text-dark-red transition-all duration-300">التالي</button>
                 </div>
                 
                 <div className="flex justify-center mt-6 z-10">
                     <AnimatePresence mode="wait">
                         <motion.div 
                             key={activeIndex}
                             initial={{ opacity: 0, y: 20 }}
                             animate={{ opacity: 1, y: 0 }}
                             exit={{ opacity: 0, y: -20 }}
                             transition={{ duration: 0.3 }}
                             className="w-full max-w-2xl text-center"
                         >
                             <div className="bg-beige/80 backdrop-blur-sm p-6 rounded-xl shadow-2xl">
                                 <h2 className="text-3xl font-bold text-dark-red">{products[activeIndex].name}</h2>
                                 <p className="text-dark-red/80 mt-2">{products[activeIndex].description}</p>
                             </div>
                         </motion.div>
                     </AnimatePresence>
                 </div>
            </div>
        </section>
    );
}