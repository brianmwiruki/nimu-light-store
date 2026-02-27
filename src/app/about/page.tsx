"use client";

import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            delay: i * 0.15,
            ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
        },
    }),
};

const pillars = [
    {
        number: "01",
        title: "Brutalist Architecture",
        body: "Our silhouettes are drawn from brutalist architecture — imposing, intentional, permanent. Nothing decorative. Everything structural.",
    },
    {
        number: "02",
        title: "Heavy Weight Fabrics",
        body: "We use heavy-weight fabrics that drape with authority. No lightweight trend fabric. No compromise on material integrity.",
    },
    {
        number: "03",
        title: "Strictly Limited",
        body: "Every drop is strictly limited. Once the archive closes, it stays closed. Scarcity is not a marketing tactic — it's a design principle.",
    },
    {
        number: "04",
        title: "Made in Nairobi",
        body: "Designed and constructed in Nairobi. We are not shipping the local aesthetic elsewhere — we are building it here.",
    },
];

export default function AboutPage() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-32 space-y-24">
            {/* Header */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={0}
                className="space-y-4"
            >
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none">
                    Brand<br />
                    <span className="text-muted">Manifesto</span>
                </h1>
                <p className="text-xs tracking-[0.4em] text-muted uppercase">
                    Nimu Apparels — Est. Nairobi
                </p>
            </motion.div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={1}
                className="h-px bg-border/50"
            />

            {/* Opening statement */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={2}
                className="space-y-8 text-sm font-light leading-loose tracking-wide max-w-2xl"
            >
                <p className="text-base md:text-lg leading-relaxed font-light">
                    Nimu Apparels explores the intersection of brutalist architecture and textile manipulation. We are not interested in the fleeting nature of modern cyclical fashion — we are concerned with{" "}
                    <span className="text-foreground font-normal">permanence, silhouette, and the space a garment occupies.</span>
                </p>
                <p>
                    Every piece is deeply considered. We prioritize heavy-weight fabrics, aggressive cuts, and a strictly controlled palette. Our garments are designed to impose, to protect, and to outlast.
                </p>
                <p>
                    Our production cycles are slow by design. Drops are infrequent and strictly limited. Once an archive is closed, it is not reopened.
                </p>
            </motion.div>

            {/* Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px border border-border/30">
                {pillars.map((pillar, i) => (
                    <motion.div
                        key={pillar.number}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={fadeUp}
                        custom={i}
                        className="p-8 md:p-10 space-y-4 border border-border/20 group hover:bg-white/[0.02] transition-colors"
                    >
                        <span className="text-[10px] tracking-[0.5em] text-muted uppercase">{pillar.number}</span>
                        <h2 className="text-lg tracking-widest uppercase font-bold">{pillar.title}</h2>
                        <p className="text-xs tracking-wider text-muted leading-relaxed">{pillar.body}</p>
                    </motion.div>
                ))}
            </div>

            {/* Delivery promise */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                custom={0}
                className="border border-border/50 p-10 grid grid-cols-1 md:grid-cols-2 gap-8"
            >
                <div className="space-y-3">
                    <span className="text-[10px] tracking-[0.5em] text-muted uppercase">Delivery — Nairobi</span>
                    <p className="text-3xl font-bold tracking-tight">24 Hours</p>
                    <p className="text-xs text-muted tracking-wider">Once your payment is confirmed, your order ships same day or next morning.</p>
                </div>
                <div className="space-y-3 md:border-l md:border-border/30 md:pl-8">
                    <span className="text-[10px] tracking-[0.5em] text-muted uppercase">Delivery — Across Kenya</span>
                    <p className="text-3xl font-bold tracking-tight">3 Days</p>
                    <p className="text-xs text-muted tracking-wider">All counties covered. You get a tracking reference when your package enters the logistics network.</p>
                </div>
            </motion.div>

            {/* Closing statement */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={fadeUp}
                custom={0}
                className="bg-white/[0.03] border border-border/50 p-10 text-center"
            >
                <p className="text-sm tracking-[0.5em] uppercase font-bold">Silence. Structure. Silhouette.</p>
                <p className="text-xs text-muted tracking-widest mt-2 uppercase">— Nimu Apparels, Nairobi</p>
            </motion.div>
        </div>
    );
}
