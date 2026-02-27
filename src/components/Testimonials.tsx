"use client";

import React from "react";
import { motion } from "framer-motion";

interface Testimonial {
    text: string;
    name: string;
    handle: string;
    initials: string;
}

const testimonials: Testimonial[] = [
    {
        text: "The oversized hoodie is insane. Fabric is heavy, structured — nothing like the fast fashion stuff. Wore it to two events and got asked about it both times.",
        name: "Malik O.",
        handle: "@malik.wav",
        initials: "MO",
    },
    {
        text: "Finally a Kenyan brand that actually delivers on the aesthetic. My order arrived faster than expected and the packaging alone felt premium.",
        name: "Amina T.",
        handle: "@aminavibes",
        initials: "AT",
    },
    {
        text: "I've been sleeping on local fashion for too long. This changed that. The cut, the colorway, the feel — it's all intentional.",
        name: "Josh K.",
        handle: "@joshkuria",
        initials: "JK",
    },
    {
        text: "Limited pieces means I always feel like I have something nobody else has. That's the whole point.",
        name: "Zara M.",
        handle: "@zaramkn",
        initials: "ZM",
    },
    {
        text: "Wore the cargo cargos on a shoot last week and everyone wanted to know where I got them. Third piece I've copped from Nimu.",
        name: "Theo N.",
        handle: "@theo.nrb",
        initials: "TN",
    },
    {
        text: "Dark, minimal, and actually fits right. This brand understands what streetwear is supposed to feel like — not just look like.",
        name: "Karis W.",
        handle: "@kariswears",
        initials: "KW",
    },
    {
        text: "Quality check is serious. No loose threads, no awkward cuts. Sizing was accurate, delivery was smooth. Will be back.",
        name: "Dennis A.",
        handle: "@dennisaura",
        initials: "DA",
    },
    {
        text: "The drop announcement caught me at 2am and I still stayed up to order. Worth it. Every single time.",
        name: "Ciku M.",
        handle: "@ciku.mode",
        initials: "CM",
    },
    {
        text: "Nairobi finally has a brand that doesn't need to look to Lagos or Accra for validation. Nimu is its own thing.",
        name: "Brian O.",
        handle: "@brianoburu",
        initials: "BO",
    },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const TestimonialsColumn = ({
    testimonials,
    duration = 15,
    className = "",
}: {
    testimonials: Testimonial[];
    duration?: number;
    className?: string;
}) => (
    <div className={className}>
        <motion.ul
            animate={{ translateY: "-50%" }}
            transition={{
                duration,
                repeat: Infinity,
                ease: "linear",
                repeatType: "loop",
            }}
            className="flex flex-col gap-4 pb-4 list-none m-0 p-0"
        >
            {[...Array(2)].map((_, outerIdx) => (
                <React.Fragment key={outerIdx}>
                    {testimonials.map(({ text, name, handle, initials }, i) => (
                        <motion.li
                            key={`${outerIdx}-${i}`}
                            aria-hidden={outerIdx === 1 ? "true" : "false"}
                            whileHover={{
                                scale: 1.02,
                                y: -4,
                                transition: { type: "spring", stiffness: 400, damping: 17 },
                            }}
                            className="p-6 border border-border/50 bg-black/[0.01] backdrop-blur-sm max-w-xs w-full cursor-default select-none hover:border-border/80 transition-colors"
                        >
                            {/* Quote */}
                            <blockquote className="m-0 p-0">
                                <p className="text-sm text-muted leading-relaxed tracking-wide">
                                    &ldquo;{text}&rdquo;
                                </p>
                                <footer className="flex items-center gap-3 mt-5">
                                    <div className="w-9 h-9 border border-border/60 flex items-center justify-center text-[10px] tracking-widest font-bold text-muted uppercase flex-shrink-0">
                                        {initials}
                                    </div>
                                    <div className="flex flex-col">
                                        <cite className="not-italic text-xs tracking-widest uppercase font-bold text-foreground">
                                            {name}
                                        </cite>
                                        <span className="text-[10px] tracking-widest text-muted mt-0.5">
                                            {handle}
                                        </span>
                                    </div>
                                </footer>
                            </blockquote>
                        </motion.li>
                    ))}
                </React.Fragment>
            ))}
        </motion.ul>
    </div>
);

export default function Testimonials() {
    return (
        <section className="py-32 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
                >
                    <h2 className="text-3xl md:text-5xl tracking-widest uppercase">
                        Worn. <br />
                        <span className="text-muted ml-8">Loved.</span>
                    </h2>
                    <p className="text-xs tracking-[0.3em] text-muted uppercase max-w-xs text-right">
                        Real people. Real fits. From the community.
                    </p>
                </motion.div>

                {/* Scrolling columns */}
                <div className="flex justify-center gap-4 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[680px] overflow-hidden">
                    <TestimonialsColumn testimonials={firstColumn} duration={18} />
                    <TestimonialsColumn
                        testimonials={secondColumn}
                        duration={22}
                        className="hidden md:block"
                    />
                    <TestimonialsColumn
                        testimonials={thirdColumn}
                        duration={20}
                        className="hidden lg:block"
                    />
                </div>
            </div>
        </section>
    );
}
