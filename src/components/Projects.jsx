import React from 'react';
import { MapPin, Users, Activity } from 'lucide-react';
import { FadeIn, Reveal } from './Reveal';

// Import images
import project1 from '../assets/projects/bar-kochba.webp';
import project2 from '../assets/projects/bialik-8-12.webp';

import bergsonImg from '../assets/projects/bergson.webp';
import project4 from '../assets/projects/bialik.webp';
import project5 from '../assets/projects/hananel.webp';
import project6 from '../assets/projects/hida.webp';
import project7 from '../assets/projects/givati.webp';
import project8 from '../assets/projects/hatzofim.webp';
import project9 from '../assets/projects/david-raziel.webp';

const projects = [
    {
        id: 1,
        address: "בר כוכבא",
        tenants: 32,
        role: "מארגן דיירים",
        status: "הושלם התהליך, קידום ברשויות",
        stage: "שלב 6 | קידום להיתרים וביצוע",
        image: project1,
        stageNumber: 6
    },
    {
        id: 2,
        address: "ביאליק 8–12",
        tenants: 36,
        role: "מארגן דיירים",
        status: "הושלם התהליך, קידום ברשויות",
        stage: "שלב 6 | קידום להיתרים וביצוע",
        image: project2,
        stageNumber: 6
    },
    {
        id: 3,
        address: "ברגסון 1–5",
        tenants: 36,
        role: "מארגן דיירים",
        status: "הושלם התהליך, קידום ברשויות",
        stage: "שלב 6 | קידום להיתרים וביצוע",
        image: bergsonImg,
        stageNumber: 6
    },
    {
        id: 4,
        address: "ביאליק",
        tenants: 84,
        role: "מארגן דיירים",
        status: "הושלם התהליך, קידום ברשויות",
        stage: "שלב 6 | קידום להיתרים וביצוע",
        image: project4,
        stageNumber: 6
    },
    {
        id: 6,
        address: 'חיד"א',
        tenants: 184,
        role: "מארגן דיירים",
        status: "החתמת דיירים על ההסכם",
        stage: "שלב 5 | חתימות והגעה לרוב של 67%",
        image: project6,
        stageNumber: 5
    },
    {
        id: 5,
        address: "חננאל",
        tenants: 18,
        role: "מארגן דיירים",
        status: "בחירת חברה יזמית",
        stage: "שלב 4 | מכרז יזמים ומשא ומתן",
        image: project5,
        stageNumber: 4
    },
    {
        id: 7,
        address: "גבעתי 2",
        tenants: 24,
        role: "מארגן דיירים",
        status: "מינוי אנשי מקצוע מטעם הדיירים",
        stage: "שלב 2 | מינוי אנשי מקצוע",
        image: project7,
        stageNumber: 2
    },
    {
        id: 8,
        address: "הצופים 2–10",
        tenants: 55,
        role: "מארגן דיירים",
        status: "מינוי אנשי מקצוע מטעם הדיירים",
        stage: "שלב 2 | מינוי אנשי מקצוע",
        image: project8,
        stageNumber: 2
    },
    {
        id: 9,
        address: "דוד רזיאל 16–32",
        tenants: 99,
        role: "מארגן דיירים",
        status: "התארגנות ראשונית ובחירת נציגות",
        stage: "שלב 1 | התארגנות ובחירת נציגות",
        image: project9,
        stageNumber: 1
    }
];

const getStageColor = (stage) => {
    switch (stage) {
        case 6: return "bg-green-100 text-green-700 border-green-200";
        case 5: return "bg-purple-100 text-purple-700 border-purple-200";
        case 4: return "bg-blue-100 text-blue-700 border-blue-200";
        case 3: return "bg-teal-100 text-teal-700 border-teal-200";
        case 2: return "bg-orange-100 text-orange-700 border-orange-200";
        case 1: return "bg-amber-100 text-amber-800 border-amber-200";
        default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
};

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-slate-50 relative overflow-hidden">

            <div className="container mx-auto px-4">
                <div className="mb-16 flex flex-col items-center">
                    <Reveal>
                        <h2 className="text-3xl md:text-5xl font-bold text-brand-text text-center mb-6">
                            פרויקטים <span className="text-brand-gold">בהתחדשות עירונית</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto text-center">
                            תמונת מצב עדכנית של הפרויקטים שאני מלווה בשטח.
                        </p>
                    </Reveal>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <FadeIn key={project.id} delay={index * 0.1} direction="up">
                            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1 h-full flex flex-col">
                                {/* Image Cover */}
                                <div className="h-56 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                                    <img
                                        src={project.image}
                                        alt={`פרויקט ${project.address}`}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                    />
                                    <h3 className="absolute bottom-4 right-4 text-white text-2xl font-bold z-20 flex items-center gap-2">
                                        <MapPin size={20} className="text-brand-gold" />
                                        {project.address}
                                    </h3>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="space-y-4 flex-grow">
                                        <div className="flex items-center gap-3 text-gray-600">
                                            <Users size={18} className="text-brand-gold shrink-0" />
                                            <span><span className="font-bold">{project.tenants}</span> דיירים</span>
                                        </div>

                                        <div className="flex items-center gap-3 text-gray-600">
                                            <Activity size={18} className="text-brand-gold shrink-0" />
                                            <span>
                                                <span className="block text-sm text-gray-500 mb-0.5">סטטוס:</span>
                                                {project.status}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-gray-100">
                                        <div className={`text-center py-2 px-4 rounded-lg border font-bold text-sm ${getStageColor(project.stageNumber)}`}>
                                            {project.stage}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
