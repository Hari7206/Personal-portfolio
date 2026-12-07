"use client";

import gsap, { SplitText, useGSAP } from "@/libs/gsap";
import { useRef } from "react";

const HeroName = ({
    children,
    className = "",
    duration = 1.1,
    stagger = 0.06,
    delay = 0.2,
    ease = "power4.out",
}) => {
    const wrapperRef = useRef(null);
    const splitRef = useRef(null);

    useGSAP(
        () => {

            splitRef.current = new SplitText(wrapperRef.current, {
                type: "lines",
            });

            const lines = splitRef.current.lines;


            gsap.set(lines, {
                yPercent: -110,
            });


            gsap.to(lines, {
                yPercent: 0,
                duration,
                delay,
                ease,
                stagger: {
                    each: stagger,
                    from: "start",
                },
            });


            return () => {
                splitRef.current?.revert();
            };
        },
        { scope: wrapperRef }
    );

    return (
        <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
            {children}
        </div>
    );
};

export default HeroName;