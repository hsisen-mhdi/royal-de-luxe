import heroBg from "@/assets/fergani-blue1.webp";

function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="absolute inset-0 overlay-dark" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
        <div className="gold-divider w-24 mx-auto mb-8" />
        <p className="font-body text-xs uppercase tracking-[0.4em] text-primary mb-6">
          تأجير فساتين الأعراس الجزائرية التقليدية
        </p>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-cream leading-tight mb-6">
          Royal de Luxe
        </h1>
        <p className="font-body text-sm md:text-base text-cream max-w-xl mx-auto mb-10 leading-relaxed">
          اكتشفي مجموعتنا الفاخرة من فساتين الأعراس الجزائرية التقليدية — أناقة حرفية ليومك الذي لا يُنسى.
        </p>
        <a
          href="#collection"
          className="inline-block bg-gold-gradient text-primary-foreground font-body text-xs uppercase tracking-[0.3em] px-10 py-4 hover:opacity-90 transition-opacity duration-300"
        >
          عرض المجموعة
        </a>
        <div className="gold-divider w-24 mx-auto mt-12" />
      </div>
    </section>
  );
}

export default HeroSection;
