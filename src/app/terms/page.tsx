export default function TermsPage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-32 space-y-16">
            <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase leading-none">
                    Terms of Service
                </h1>
                <p className="text-xs tracking-[0.3em] text-muted uppercase">Legal Framework</p>
            </div>

            <div className="h-px w-24 bg-border/50" />

            <div className="space-y-8 text-sm font-light leading-loose tracking-wide text-muted">
                <p>
                    By accessing or navigating the Nimu Apparels system, you agree to be bound by these operational terms. All designs, imagery, and text are intellectual property of Nimu Apparels.
                </p>
                <h2 className="text-foreground tracking-widest uppercase text-xs pt-4 font-bold">1. Commerce & Transactions</h2>
                <p>
                    All payments are processed securely via Paystack. We do not hold raw credit card data on our servers. In the event of pricing errors or inventory malfunction, we reserve the right to cancel and refund any affected acquisition.
                </p>
                <h2 className="text-foreground tracking-widest uppercase text-xs pt-4 font-bold">2. Liability Limitation</h2>
                <p>
                    Under no circumstances shall Nimu Apparels be liable for indirect, incidental, or consequential damages resulting from the use of our garments or digital platforms.
                </p>
                <p className="pt-8 text-xs">Last Updated: February 2026</p>
            </div>
        </div>
    );
}
