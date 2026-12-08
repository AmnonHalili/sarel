import React from 'react';
import { KeyRound, ShieldCheck, Landmark, Info } from 'lucide-react';
import { FadeIn, Reveal } from './Reveal';

const topCards = [
    {
        icon: Landmark,
        title: 'ביטחון לפני הפינוי',
        text: 'פינוי בעלי הדירות מתבצע בהתאם להסכם הפרויקט ולאחר העמדת הבטוחות והערבויות הנדרשות, לרבות ערבות חוק מכר להבטחת שווי דירת התמורה החדשה.'
    },
    {
        icon: KeyRound,
        title: 'דמי שכירות בתקופת הבנייה',
        text: 'עם פינוי הדירה, בעלי הדירות זכאים לדמי שכירות חודשיים במימון היזם, עד למסירת דירתם החדשה וקבלת המפתח. גובה דמי השכירות ייקבע בהתאם להערכת שמאי ולמנגנון שנקבע בהסכם, תוך התייחסות לשווי השכירות בשוק ולתנאים הקיימים.'
    }
];

const seniorOptions = [
    'שתי דירות קטנות במקום דירת התמורה.',
    'דירה קטנה בתוספת תשלום כספי בגין הפרש השווי.',
    'קבלת שווי מהוון של דירת התמורה לצורך רכישת דירה חלופית, לא יאוחר ממועד הפינוי, בהתאם לתנאי החוק.'
];

const IconBadge = ({ icon: Icon }) => (
    <div className="w-14 h-14 rounded-full bg-brand-gold/15 flex items-center justify-center mb-5">
        <Icon size={28} className="text-brand-gold" aria-hidden="true" />
    </div>
);

const TenantRights = () => {
    return (
        <section id="rights" className="py-24 bg-white relative overflow-hidden" dir="rtl">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="mb-14 flex flex-col items-center">
                    <Reveal>
                        <div className="flex justify-center mb-4 text-brand-gold">
                            <Info size={40} strokeWidth={1.5} aria-hidden="true" />
                        </div>
                    </Reveal>
                    <Reveal>
                        <h2 className="text-3xl md:text-5xl font-bold text-brand-text text-center mb-4">
                            חשוב לדעת<span className="hidden md:inline"> – </span><span className="block md:inline text-brand-gold mt-2 md:mt-0">זכויות הדיירים בתקופת הפינוי</span>
                        </h2>
                    </Reveal>
                </div>

                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                    {topCards.map((card) => (
                        <FadeIn key={card.title}>
                            <div className="h-full bg-slate-50 border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
                                <IconBadge icon={card.icon} />
                                <h3 className="text-xl md:text-2xl font-bold text-brand-text mb-3">
                                    {card.title}
                                </h3>
                                <p className="text-gray-700 text-lg leading-relaxed">{card.text}</p>
                            </div>
                        </FadeIn>
                    ))}

                    {/* Senior protection */}
                    <FadeIn className="md:col-span-2">
                        <div className="bg-white border-2 border-brand-gold/40 rounded-2xl p-6 md:p-8 shadow-lg">
                            <IconBadge icon={ShieldCheck} />
                            <h3 className="text-xl md:text-2xl font-bold text-brand-text mb-3">
                                הגנה מיוחדת לבני 70 ומעלה
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed mb-5">
                                חוק הגנת הקשיש מעניק לבעלי דירות העומדים בתנאי החוק אפשרויות תמורה מיוחדות, מעבר לדירת התמורה הרגילה, בהתאם לגילם ולתנאי הזכאות:
                            </p>
                            <ul className="space-y-3 text-gray-700 text-lg">
                                {seniorOptions.map((option) => (
                                    <li key={option} className="flex items-start gap-3">
                                        <span className="mt-2.5 w-2 h-2 rounded-full shrink-0 bg-brand-gold" aria-hidden="true"></span>
                                        <span>{option}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
};

export default TenantRights;
