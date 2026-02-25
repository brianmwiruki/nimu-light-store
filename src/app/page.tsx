import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/Button";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const featuredProducts = await prisma.product.findMany({
    where: { isAvailable: true },
    take: 3,
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)]">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex flex-col justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col pt-20">
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter uppercase leading-none mix-blend-difference">
            <span className="block translate-x-4 md:translate-x-12 opacity-90 animate-fade-in" style={{ animationDelay: '0ms' }}>NIMU</span>
            <span className="block ml-12 md:ml-32 opacity-80 animate-fade-in" style={{ animationDelay: '200ms' }}>APPARELS</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-16 md:mt-24">
            <div className="md:col-start-8 md:col-span-5 flex flex-col space-y-8 animate-fade-in" style={{ animationDelay: '400ms' }}>
              <p className="text-xl md:text-2xl tracking-widest uppercase font-light leading-relaxed">
                Dark Avant-Garde Minimal Streetwear
              </p>
              <div className="h-px w-24 bg-border" />
              <p className="text-muted tracking-widest uppercase text-sm">
                Oversized Fits. Distinct Presence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <Link href="/drops">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    View Catalog
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Preview Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="text-3xl md:text-5xl tracking-widest uppercase">
              Selected <br /> <span className="text-muted ml-8">Archive</span>
            </h2>
            <Link href="/drops" className="tracking-widest uppercase text-xs hover:text-muted transition-colors border-b border-border pb-1">
              Explore All Drops
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
            {featuredProducts.length === 0 ? (
              <div className="col-span-1 md:col-span-3 text-center py-20 tracking-widest text-xs uppercase text-muted">Awaiting Genesis Deployment</div>
            ) : (
              featuredProducts.map((product, index) => {
                const mtClass = index === 1 ? 'md:mt-24' : index === 2 ? 'lg:mt-48' : '';
                return (
                  <Link href={`/product/${product.id}`} key={product.id} className={`flex flex-col space-y-6 ${mtClass}`}>
                    <div className="aspect-[3/4] bg-border/20 w-full relative overflow-hidden group">
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm mix-blend-overlay transition-opacity duration-700 opacity-0 group-hover:opacity-100" />
                      <div className="absolute inset-0 flex items-center justify-center text-foreground tracking-widest text-xs uppercase z-10 transition-opacity duration-500 opacity-0 group-hover:opacity-100">
                        View Details
                      </div>
                    </div>
                    <div className="flex justify-between items-start">
                      <span className="text-xs tracking-widest uppercase text-muted truncate max-w-[70%]">{product.name}</span>
                      <span className="text-xs tracking-widest uppercase">0{index + 1}</span>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
