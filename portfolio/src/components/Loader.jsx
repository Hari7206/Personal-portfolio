"use client";

import { useRef, useState, useEffect } from "react";
import gsap, { SplitText, ScrollTrigger, useGSAP } from "@/libs/gsap";

const INK = "#171717";

export default function Loader({ onComplete }) {
    const [done, setDone] = useState(false);

    const rootRef = useRef(null);
    const lightRef = useRef(null);
    const darkRef = useRef(null);
    const sceneRef = useRef(null);
    const glowRef = useRef(null);
    const textRef = useRef(null);


    useEffect(() => {
        window.scrollTo(0, 0);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prev;
        };
    }, []);

    useGSAP(
        () => {
            const paths = gsap.utils.toArray(".draw", sceneRef.current);


            paths.forEach((p) => {
                const len = p.getTotalLength();

                gsap.set(p, {
                    strokeDasharray: `${len} ${len + 10}`,
                    strokeDashoffset: len + 4,
                });
            });

            const split = new SplitText(textRef.current, { type: "chars" });
            gsap.set(split.chars, { yPercent: 115 });
            gsap.set(glowRef.current, { opacity: 0 });
            gsap.set(".cursor", { opacity: 0 });



            gsap.set([sceneRef.current, textRef.current], {
                visibility: "visible",
            });



            const typing = gsap.timeline({ paused: true });
            typing
                .to(
                    ".hand",
                    {
                        y: -3,
                        duration: 0.09,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    },
                    0,
                )
                .to(
                    ".hand",
                    {
                        x: 5,
                        duration: 0.55,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    },
                    0,
                )
                .fromTo(
                    ".cursor",
                    { opacity: 0 },
                    {
                        opacity: 1,
                        duration: 0.4,
                        repeat: -1,
                        yoyo: true,
                        ease: "steps(1)",
                    },
                    0,
                );

            const finish = () => {
                document.body.style.overflow = "";
                ScrollTrigger.refresh();
                setDone(true);
                onComplete?.();
            };

            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;

            if (reduceMotion) {
                window.dispatchEvent(new Event("loader:reveal"));
                gsap.delayedCall(0.2, finish);
                return () => split.revert();
            }

            const tl = gsap.timeline({ onComplete: finish });


            tl.to(".g-room .draw", {
                strokeDashoffset: 0,
                duration: 0.9,
                ease: "power2.inOut",
                stagger: 0.08,
            })
                .to(
                    ".g-desk .draw",
                    {
                        strokeDashoffset: 0,
                        duration: 0.9,
                        ease: "power2.inOut",
                        stagger: 0.07,
                    },
                    "-=0.55",
                )
                .to(
                    ".g-pc .draw",
                    {
                        strokeDashoffset: 0,
                        duration: 0.8,
                        ease: "power2.inOut",
                        stagger: 0.06,
                    },
                    "-=0.45",
                )
                .to(
                    ".g-student .draw",
                    {
                        strokeDashoffset: 0,
                        duration: 1.1,
                        ease: "power2.inOut",
                        stagger: 0.1,
                    },
                    "-=0.45",
                )
                .to(
                    ".g-details .draw",
                    {
                        strokeDashoffset: 0,
                        duration: 0.7,
                        ease: "power2.out",
                        stagger: 0.05,
                    },
                    "-=0.5",
                )

                .to(glowRef.current, {
                    opacity: 1,
                    duration: 0.8,
                    ease: "power1.inOut",
                })

                .add(() => typing.play(), "<")

                .to(
                    sceneRef.current,
                    {
                        yPercent: -12,
                        opacity: 0,
                        duration: 0.7,
                        ease: "power3.in",
                    },
                    "+=1.2",
                )
                .add(() => typing.pause(), "<")
                .to(
                    split.chars,
                    {
                        yPercent: 0,
                        duration: 0.85,
                        ease: "power4.out",
                        stagger: 0.045,
                    },
                    "-=0.25",
                )

                .to(
                    split.chars,
                    {
                        yPercent: -115,
                        duration: 0.6,
                        ease: "power3.in",
                        stagger: 0.03,
                    },
                    "+=0.6",
                )


                .add(() => window.dispatchEvent(new Event("loader:reveal")), "-=0.1")
                .to(
                    lightRef.current,
                    {
                        yPercent: -100,
                        borderBottomLeftRadius: "50% 12vh",
                        borderBottomRightRadius: "50% 12vh",
                        duration: 1.1,
                        ease: "power4.inOut",
                    },
                    "<",
                )
                .to(
                    darkRef.current,
                    {
                        yPercent: -100,
                        duration: 1.1,
                        ease: "power4.inOut",
                    },
                    "<0.14",
                );

            return () => split.revert();
        },
        { scope: rootRef },
    );

    if (done) return null;

    return (
        <div
            ref={rootRef}
            className="fixed inset-0 z-[9999]"
            role="status"
            aria-label="Loading portfolio"
        >

            <div ref={darkRef} className="absolute inset-0 bg-neutral-900" />


            <div
                ref={lightRef}
                className="absolute inset-0 flex items-center justify-center overflow-hidden bg-neutral-100"
            >

                <svg
                    ref={sceneRef}
                    viewBox="0 0 600 400"
                    className="absolute w-[min(88vw,640px)]"
                    style={{ visibility: "hidden" }}
                    fill="none"
                    stroke={INK}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >

                    <path
                        ref={glowRef}
                        d="M490 170 L506 184 L505 250 L405 250 Z"
                        fill="#f2b84b"
                        fillOpacity="0.22"
                        stroke="none"
                    />


                    <g className="g-room">
                        <path className="draw" d="M30 340 H570" />
                        <path className="draw" d="M60 118 H200" />
                        <path className="draw" d="M70 118 V78 H88 V118" />
                        <path className="draw" d="M92 118 V66 H112 V118" />
                        <path className="draw" d="M116 118 V84 H132 V118" />
                        <path
                            className="draw"
                            d="M142 118 L152 80 L168 84 L160 118"
                        />
                    </g>


                    <g className="g-desk">
                        <path className="draw" d="M120 250 H570" />
                        <path className="draw" d="M120 250 V263 H570 V250" />
                        <path className="draw" d="M140 263 V340" />
                        <path className="draw" d="M550 263 V340" />

                        <path className="draw" d="M200 186 V298" />
                        <path className="draw" d="M200 298 H278" />
                        <path className="draw" d="M214 298 V340" />
                        <path className="draw" d="M264 298 V340" />
                    </g>


                    <g className="g-student">

                        <circle className="draw" cx="262" cy="150" r="25" />

                        <path
                            className="draw"
                            d="M238 152 C234 120 276 112 288 138"
                        />

                        <path
                            className="draw"
                            d="M254 174 C248 186 238 196 232 214 C226 236 230 262 238 284"
                        />

                        <path
                            className="draw"
                            d="M272 172 C284 192 292 214 296 246"
                        />

                        <path
                            className="draw"
                            d="M266 196 C290 212 314 228 340 241"
                        />

                        <g className="hand">
                            <path className="draw" d="M338 241 Q350 233 366 243" />
                            <path className="draw" d="M352 245 V248" />
                            <path className="draw" d="M358 245 V248" />
                            <path className="draw" d="M364 245 V248" />
                        </g>

                        <path className="draw" d="M238 284 H326" />
                        <path className="draw" d="M326 284 V338" />
                        <path className="draw" d="M326 338 H352" />
                    </g>



                    <g className="g-pc">
                        <rect
                            className="draw"
                            x="380"
                            y="150"
                            width="100"
                            height="76"
                            rx="4"
                        />
                        <path className="draw" d="M430 226 V247" />
                        <path className="draw" d="M410 249 H450" />
                        <path className="draw" d="M326 250 V245 H398 V250" />
                        <path className="draw" d="M392 166 H430" />
                        <path className="draw" d="M392 178 H456" />
                        <path className="draw" d="M404 190 H442" />
                        <path className="draw" d="M404 202 H466" />
                        <path className="draw" d="M392 214 H418" />

                        <path className="cursor" d="M424 209 V219" />
                    </g>


                    <g className="g-details">
                        <path className="draw" d="M532 250 H566" />
                        <path className="draw" d="M549 250 L555 198 L520 152" />
                        <path
                            className="draw"
                            d="M532 140 L490 170 L506 184 L542 154 Z"
                        />
                    </g>
                </svg>


                <div className="overflow-hidden pb-[0.08em]">
                    <h1
                        ref={textRef}
                        style={{ visibility: "hidden" }}
                        className="select-none text-[16vw] font-semibold leading-none tracking-tighter text-neutral-900 md:text-[10rem]"
                    >
                        Portfolio
                    </h1>
                </div>
            </div>
        </div>
    );
}