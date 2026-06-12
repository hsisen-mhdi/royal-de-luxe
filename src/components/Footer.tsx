import logo from "@/assets/logo.webp";

const Footer = () => {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="container mx-auto px-4 text-center">
        <img src={logo} alt="Royal de Luxe" className="h-16 w-16 object-contain mx-auto mb-4" />
        <p className="font-display text-xl text-gold-gradient mb-2">Royal de Luxe</p>
        <p className="font-body text-xs text-muted-foreground tracking-widest">
          تأجير فساتين الأعراس الجزائرية التقليدية
        </p>
        <div className="gold-divider w-16 mx-auto my-6" />
        <p className="font-body text-xs text-muted-foreground">
          © {new Date().getFullYear()} Royal de Luxe. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
