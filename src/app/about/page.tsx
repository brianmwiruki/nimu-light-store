export default function AboutPage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-32 space-y-16">
            <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase leading-none">
                    Brand Manifesto
                </h1>
                <p className="text-xs tracking-[0.3em] text-muted uppercase">Nimu Apparels</p>
            </div>

            <div className="h-px w-24 bg-border/50" />

            <div className="space-y-8 text-sm font-light leading-loose tracking-wide">
                <p>
                    Nimu Apparels explores the intersection of brutalist architecture and textile manipulation. We are not interested in the fleeting nature of modern cyclical fashion; we are concerned with permanence, silhouette, and the space a garment occupies.
                </p>
                <p>
                    Every piece is deeply considered. We prioritize heavy-weight fabrics, aggressive cuts, and a strictly controlled monochromatic palette. Our garments are designed to impose, to protect, and to outlast.
                </p>
                <p>
                    Our production cycles are slow by design. Drops are infrequent and strictly limited. Once an archive is closed, it is not reopened.
                </p>
            </div>

            <div className="bg-white/5 border border-border/50 p-8 text-center mt-12">
                <p className="text-xs tracking-widest uppercase font-bold">Silence. Structure. Silhouette.</p>
            </div>
        </div>
    );
}
