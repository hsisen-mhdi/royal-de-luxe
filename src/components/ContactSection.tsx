import { Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-body text-xs uppercase tracking-[0.4em] text-primary mb-4">تواصلي معنا</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-cream mb-4">اتصل بنا</h2>
          <div className="gold-divider w-20 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {[
            { icon: Phone, title: "الهاتف", info: "0670185238", sub: "اتصلي بنا في أي وقت",link: "tel:0670185238" },
            { icon: MapPin, title: "الموقع", info: "Alger / essayage par rendez-vous à domicile", sub: "زوري صالة العرض" },
            { icon: Clock, title: "ساعات العمل", info: "السبت - الخميس: 09:00 - 17:00", sub: "الجمعة: مغلق" },
            { icon: Instagram, title: "انستغرام", info: "@Royal_de_luxe_", sub: "تابعينا", link: "https://www.instagram.com/royal_de_luxe_?igsh=MWh0bzIxb3lteGhkdg==" },
            { icon: Facebook, title: "فيسبوك", info: "Royal de Luxe bba", sub: "أعجبي بصفحتنا", link: "https://www.facebook.com/share/1Cf28247ch/?mibextid=wwXIfr" },
          ].map((item) => {
            const content = (
              <>
                <item.icon className="w-6 h-6 text-primary mx-auto mb-4" />
                <h3 className="font-display text-lg text-cream mb-2">{item.title}</h3>
                <p className="font-body text-sm text-foreground mb-1">{item.info}</p>
                <p className="font-body text-xs text-muted-foreground">{item.sub}</p>
              </>
            );

            return item.link ? (
              <a
                key={item.title}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center p-6 bg-card border border-border hover:border-primary/30 transition-colors duration-300 block"
              >
                {content}
              </a>
            ) : (
              <div key={item.title} className="text-center p-6 bg-card border border-border hover:border-primary/30 transition-colors duration-300">
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
