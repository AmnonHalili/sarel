import React, { useEffect, useRef, useState } from 'react';
import heroVideo from '../assets/media/hero.mp4';
import heroPoster from '../assets/media/hero-poster.webp';
import heroEnd from '../assets/media/hero-end.webp';
import heroMobileVideo from '../assets/media/hero-mobile.mp4';
import heroMobilePoster from '../assets/media/hero-mobile-poster.webp';
import heroMobileEnd from '../assets/media/hero-mobile-end.webp';

const MOBILE_QUERY = '(max-width: 767px)';
const MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const useMediaQuery = (query) => {
    const [matches, setMatches] = useState(
        () => typeof window !== 'undefined' && window.matchMedia(query).matches
    );

    useEffect(() => {
        const mq = window.matchMedia(query);
        const onChange = (e) => setMatches(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, [query]);

    return matches;
};

const Hero = () => {
    const videoRef = useRef(null);
    const reducedMotion = useMediaQuery(MOTION_QUERY);
    const isMobile = useMediaQuery(MOBILE_QUERY);
    const media = isMobile
        ? { video: heroMobileVideo, poster: heroMobilePoster, end: heroMobileEnd }
        : { video: heroVideo, poster: heroPoster, end: heroEnd };

    useEffect(() => {
        const v = videoRef.current;
        if (!v || reducedMotion) return;
        v.play().catch(() => {});
    }, [reducedMotion, media.video]);

    return (
        <section className="relative w-full aspect-[9/16] md:aspect-video max-h-[85vh] overflow-hidden bg-slate-900">
            {reducedMotion ? (
                <img
                    src={media.end}
                    alt="שראל חלפון - מארגן דיירים | התחדשות עירונית"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center"
                />
            ) : (
                <video
                    ref={videoRef}
                    key={media.video}
                    src={media.video}
                    poster={media.poster}
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    aria-label="שראל חלפון - מארגן דיירים | התחדשות עירונית"
                    className="w-full h-full object-cover object-center"
                />
            )}
        </section>
    );
};

export default Hero;
