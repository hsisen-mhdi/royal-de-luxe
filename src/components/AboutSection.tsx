import logo from "@/assets/logo.webp";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-body text-xs uppercase tracking-[0.4em] text-primary mb-4">قصتنا</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-cream mb-4">من نحن</h2>
          <div className="gold-divider w-20 mx-auto mb-12" />

          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-shrink-0">
              <img src={logo} alt="Royal de Luxe" className="w-48 h-48 object-contain" />
            </div>
            <div className="text-right">
              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                في <span className="text-primary font-semibold">Royal de Luxe</span>، نحتفي بالجمال الخالد للتقاليد الجزائرية.
                متخصصون في أزياء الأعراس التقليدية — من <em>الكاراكو</em> الأيقوني إلى <em>القفطان</em> الملكي
                و<em>البلوزة</em> الأنيقة — نقدم مجموعة مختارة من الأزياء المصنوعة يدويًا بتطريز ذهبي دقيق
                وأقمشة فاخرة.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                كل قطعة في مجموعتنا تروي قصة تراث وحرفية توارثتها الأجيال. نحن ملتزمون بمساعدة كل عروس
                لتتألق بأناقة جزائرية أصيلة في يومها المميز.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                خدمة التأجير لدينا تتيح لكل امرأة فرصة تجربة روعة الأزياء التقليدية الجزائرية للأعراس
                دون تنازل، مع ضمان الحفاظ على كل فستان بأعلى معايير الفخامة.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
