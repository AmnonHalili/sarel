import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Reveal } from './Reveal';
import { faqs } from '../data/faqs';


const FAQItem = ({ faq, isOpen, toggleOpen }) => {
    return (
        <div className="border-b border-gray-100 last:border-0">
            <button
                onClick={toggleOpen}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${faq.id}`}
                className="w-full text-right py-5 px-6 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold"
            >
                <div className="flex items-center gap-3">
                    <span className="font-bold text-lg text-brand-text">{faq.question}</span>
                </div>
                <div className={`text-brand-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDown size={20} />
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <Motion.div
                        id={`faq-answer-${faq.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                            {faq.answer}
                        </div>
                    </Motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = () => {
    const [openId, setOpenId] = useState(null);

    const toggleItem = (id) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section id="faq" className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <Reveal>
                        <h2 className="text-3xl md:text-5xl font-bold text-brand-text text-center mb-6">
                            שאלות <span className="text-brand-gold">ותשובות נפוצות</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto text-center">
                            כל מה שחשוב לדעת על תהליך הפינוי בינוי והליווי שלי.
                        </p>
                    </Reveal>
                </div>

                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    {faqs.map((faq) => (
                        <FAQItem
                            key={faq.id}
                            faq={faq}
                            isOpen={openId === faq.id}
                            toggleOpen={() => toggleItem(faq.id)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
