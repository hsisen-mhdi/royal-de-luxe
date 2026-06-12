import { useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import collection1 from "@/assets/karakou-noir-royale4.webp";
import collection2 from "@/assets/karakou-noir-royale.webp";
import collection3 from "@/assets/karakou-noir-royale1.webp";
import collection4 from "@/assets/karakou-noir-royale2.webp";
import collection5 from "@/assets/karakou-bleu-royale4.webp";
import collection6 from "@/assets/karakou-bleu-royale.webp";
import collection7 from "@/assets/karakou-bleu-royale1.webp";
import collection8 from "@/assets/karakou-bleu-royale3.webp";
import collection9 from "@/assets/karakou-rouge.webp";
import collection10 from "@/assets/karakou-rouge1.webp";
import collection11 from "@/assets/ghelila-algeroise1.webp";
import collection12 from "@/assets/ghelila-algeroise.webp";
import collection13 from "@/assets/ghelila-algeroise2.webp";
import collection14 from "@/assets/ghelila-algeroise3.webp";
import collection15 from "@/assets/bedrone-blanc-avec-bernous2.webp";
import collection16 from "@/assets/bedrone-blanc-avec-bernous.webp";
import collection17 from "@/assets/bedrone-blanc-avec-bernous1.webp";
import collection18 from "@/assets/bedroune-voilet.webp";
import collection19 from "@/assets/bedroune-voilet1.webp";
import collection20 from "@/assets/bedroune-voilet2.webp";
import collection21 from "@/assets/fergani-blue.webp";
import collection22 from "@/assets/fergani-blue1.webp";
import collection23 from "@/assets/fergani-blue2.webp";
import collection24 from "@/assets/fergani-blue3.webp";
import collection25 from "@/assets/gandoura-constantinoise.webp";
import collection26 from "@/assets/gandoura-constantinoise1.webp";
import collection27 from "@/assets/gandoura-constantinoise2.webp";
import collection28 from "@/assets/gandoura-constantinoise3.webp";
import collection29 from "@/assets/caftan-bleu-royale.webp";
import collection30 from "@/assets/caftan-bleu-royale1.webp";
import collection31 from "@/assets/caftan-bleu-royale2.webp";
import collection32 from "@/assets/caftan-bleu-royale3.webp";
import collection33 from "@/assets/caftan-bleu-royale4.webp";
import collection34 from "@/assets/caftan-sirene-bleu.webp";
import collection35 from "@/assets/caftan-sirene-bleu1.webp";
import collection36 from "@/assets/caftan-sirene-bleu2.webp";
import collection37 from "@/assets/caftan-sirene-bleu3.webp";
import collection38 from "@/assets/chaoui-royale.webp";
import collection39 from "@/assets/chaoui-royale1.webp";
import collection40 from "@/assets/chaoui.webp";
import collection41 from "@/assets/chaoui1.webp";
import collection42 from "@/assets/chaoui2.webp";
import collection43 from "@/assets/chaoui3.webp";
import collection44 from "@/assets/binoire-staifi.webp";
import collection45 from "@/assets/binoire-staifi1.webp";
import collection46 from "@/assets/binoire-staifi2.webp";
import collection47 from "@/assets/binoire-staifi3.webp";
import collection48 from "@/assets/blouza-oranaise.webp";
import collection49 from "@/assets/blouza-oranaise1.webp";
import collection50 from "@/assets/blouza-oranaise2.webp";
import collection51 from "@/assets/blouza-oranaise3.webp";
import collection52 from "@/assets/blouza-oranaise4.webp";
import collection53 from "@/assets/blousa-oranaise-moderne.webp";
import collection54 from "@/assets/blousa-oranaise-moderne1.webp";
import collection55 from "@/assets/blousa-oranaise-moderne2.webp";
import collection56 from "@/assets/gandoura-constantinoise-bleu.webp";
import collection57 from "@/assets/gandoura-constantinoise-bleu1.webp";
import collection58 from "@/assets/karakou-bleu-petrole.webp";
import collection59 from "@/assets/karakou-bleu-petrole1.webp";
import collection60 from "@/assets/karakou-bleu-petrole2.webp";
import collection61 from "@/assets/chaoui-royale2.webp";
import collection62 from "@/assets/karakou-noir-royale3.webp";
import OrderModal from "./OrderModal";

export interface Product {
  id: string;
  name: string;
  description: string;
  images: string[];
  available: boolean;
  promotion?: string;
}

const products: Product[] = [
  {
    id: "1",
    name: "Karakou Noir Royale Avec Voile",
    description: "كاراكو اسود ملكي بتطريز ذهبي متقون وغطاء خلفي يعكس الأناقة والتميز العاصمي.",
    images: [collection1, collection2, collection3, collection4, collection62],
    available: true,
    promotion: "الأكثر طلبًا",
  },
  {
    id: "2",
    name: "Karakou Bleu Royale Avec Voile",
    description: "كاراكو ازرق ملكي بتطريز ذهبي متقون وغطاء خلفي يعكس الأناقة والتميز العاصمي.",
    images: [collection5, collection6, collection7, collection8],
    available: true,
  },
  {
    id: "3",
    name: "Karakou Rouge Avec Voile",
    description: "كاراكو احمر بتطريز ذهبي متقون وغطاء خلفي يعكس الأناقة والتميز العاصمي.",
    images: [collection9, collection10],
    available: true,
  },
  {
    id: "4",
    name: "Ghelila Algeroise",
    description: "غليلة عاصمية بتصميم انيق وعصري يعكس أصالة وعراقة الجزائر العاصمة ومناسب للأعراس والمناسبات الخاصة.",
    images: [collection11, collection12, collection13, collection14],
    available: true,
    promotion: " وصل حديثًا",
  },
  {
    id: "5",
    name: "Bedrone Blanc Avec Bernous",
    description: "البدرون يأتي بتصميم ابيض عصري وبرنوس مسدول بتطريز ذهبي فاخر لإضافة لمسة ملكية.",
    images: [collection15, collection16, collection17],
    available: true,
  },
  {
    id: "6",
    name: "Bedrone Violet Royale",
    description: "بدرون عصري ملكي بلون بنفسجي مميز وتطريز ذهبي فاخر مع رداء في الخلف.",
    images: [collection18, collection19, collection20],
    available: true,
    promotion: "عرض خاص",
  },
  {
    id: "7",
    name: "Karakou Bleu Pétrole",
    description: "كاراكو بلون ازرق مميز وبتطريز عصري يعكس الأناقة والتميز العاصمي.",
    images: [collection58, collection59, collection60],
    available: true,
  },
  {
    id: "8",
    name: "Gandoura Constantinoise Moderne",
    description: "ڤندورة قسنطينية رمز الأصالة والأناقة بلمسة عصرية،لون ازرق ملكي وتطريز ذهبي فاخر.",
    images: [collection21, collection22, collection23, collection24],
    available: true,
    promotion: "الأكثر طلبًا",
  },
  {
    id: "9",
    name: "Gandoura Rouge Constantinoise",
    description:"الڤندورة القسنطينية الأصلية تأتي باللون الأحمر الملكي والتطريز الذهبي المتقن لتكون الخيار الأمثل لمناسباتك الخاصة.",
    images: [collection25, collection26, collection27, collection28],
    available: true,
    promotion: " وصل حديثًا",
  },
  {
    id: "10",
    name: "Gandoura Bleu Constantinoise",
    description: "ڤندورة قسنطينية تقليدية زرقاء بتطريز ذهبي متقن لإطلالاتك المميزة.",
    images: [collection56, collection57],
    available: true,
  },
  {
    id: "11",
    name: "Caftan Bleu Royale",
    description: "القفطان الجزائري الأزرق الملكي بقماش ذو جودة عالية،قطعة مميزة لا تليق إلا بالأميرات.",
    images: [collection29, collection30, collection31, collection32, collection33],
    available: true,
  },
  {
    id: "12",
    name: "Caftan Siréne Bleu",
    description: "قفطان عصري بلون ازرق مميز مستوحى من حوريات البحر،قطعة خيالية تستحق التجربة.",
    images: [collection34, collection35, collection36, collection37],
    available: true,
  },
  {
    id: "13",
    name: "Chaoui Royale",
    description: "اللباس الشاوي الملكي بلمسة عصرية ولون اخضر جذاب ، قطعة تمزج بين العراقة والفخامة المعاصرة.",
    images: [collection38, collection61, collection39],
    available: true,
    promotion: "الأكثر طلبًا",
  },
  {
    id: "14",
    name: "Chaoui",
    description: "اللباس الشاوي التقليدي من بين الأزياء المميزة والمهمة في الشرق الجزائري التي تستحق التجربة.",
    images: [collection40, collection41, collection42, collection43],
    available: true,
  },
  {
    id: "15",
    name: "Binoire Staifi",
    description: "البينوار السطايفي الزي الرسمي لمدينة سطيف العريقة،قطعة فريدة ومميزة تستحق التجربة.",
    images: [collection44, collection45, collection46, collection47],
    available: true,
  },
  {
    id: "16",
    name: "Blousa Oranaise",
    description: "البلوزة الوهرانية الغنية عن التعريف.تأتي بلون بيج فاخر ممزوج بأحجار الأزرق الياقوتي.",
    images: [collection48, collection49, collection50, collection51, collection52],
    available: true,
  },
  {
    id: "17",
    name: "Blousa Oranaise Moderne",
    description: "بلوزة وهرانية بلمسة عصرية مستوحات من القفطان الجزائري قطعة ملكية بإمتياز.",
    images: [collection53, collection54, collection55],
    available: true,
  },

];



const ProductCarousel = ({ images, name }: { images: string[]; name: string }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, direction: "rtl" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useState(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  });

  if (images.length === 1) {
    return (
      <img src={images[0]} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
    );
  }

  return (
    <div className="relative w-full h-full">
      <div ref={emblaRef} className="overflow-hidden h-full">
        <div className="flex h-full">
          {images.map((img, i) => (
            <div key={i} className="flex-[0_0_100%] min-w-0 h-full">
              <img src={img} alt={`${name} - ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
      <button onClick={scrollPrev} className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/60 hover:bg-background/80 text-cream rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <ChevronRight className="w-4 h-4" />
      </button>
      <button onClick={scrollNext} className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/60 hover:bg-background/80 text-cream rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <ChevronLeft className="w-4 h-4" />
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, i) => (
          <span key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i === selectedIndex ? "bg-primary" : "bg-cream/50"}`} />
        ))}
      </div>
    </div>
  );
};

const CollectionSection = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section id="collection" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-body text-xs uppercase tracking-[0.4em] text-primary mb-4">فساتيننا</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-cream mb-4">المجموعة</h2>
          <div className="gold-divider w-20 mx-auto" />
        </div>



        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-card border border-border overflow-hidden hover:border-primary/50 transition-all duration-500"
            >
              <div className="relative overflow-hidden aspect-[3/4]">
                <ProductCarousel images={product.images} name={product.name} />
                <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                  {product.promotion && (
                    <span className="bg-gold-gradient text-primary-foreground font-body text-[10px] uppercase tracking-widest px-3 py-1">
                      {product.promotion}
                    </span>
                  )}
                  {!product.available && (
                    <span className="bg-muted text-muted-foreground font-body text-[10px] uppercase tracking-widest px-3 py-1">
                      مؤجرة حاليًا
                    </span>
                  )}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl text-cream mb-2">{product.name}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className={`font-body text-xs tracking-widest ${product.available ? "text-primary" : "text-muted-foreground"}`}>
                    {product.available ? "✦ متوفرة" : "✦ غير متوفرة"}
                  </span>
                  {product.available && (
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="font-body text-xs tracking-widest text-primary hover:text-gold-light transition-colors border-b border-primary/30 hover:border-primary pb-0.5"
                    >
                      احجزي الآن
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <OrderModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
};

export default CollectionSection;
