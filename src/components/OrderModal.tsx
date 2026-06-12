import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Product } from "./CollectionSection";
import { z } from "zod";

const orderSchema = z.object({
  name: z.string().trim().min(1, "الاسم مطلوب").max(100),
  address: z.string().trim().min(1, "العنوان مطلوب").max(300),
  phone: z.string().trim().min(1, "رقم الهاتف مطلوب").max(30),
});

interface OrderModalProps {
  product: Product | null;
  onClose: () => void;
}

const OrderModal = ({ product, onClose }: OrderModalProps) => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;

    const result = orderSchema.safeParse({ name, address, phone });
    if (!result.success) {
      toast.error(result.error.errors[0].message);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-telegram-order", {
        body: {
          name: result.data.name,
          address: result.data.address,
          phone: result.data.phone,
          product: product.name,
        },
      });

      if (error) throw error;

      toast.success("تم إرسال طلبك بنجاح! سنتواصل معك قريبًا.");
      setName("");
      setAddress("");
      setPhone("");
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("فشل إرسال الطلب. يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="bg-card border-border max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-cream">
            حجز: {product?.name}
          </DialogTitle>
        </DialogHeader>

        <div className="gold-divider w-full my-2" />

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Label htmlFor="name" className="font-body text-xs tracking-widest text-muted-foreground">
              الاسم الكامل
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اسمك الكامل"
              className="mt-2 bg-secondary border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
              required
              maxLength={100}
            />
          </div>

          <div>
            <Label htmlFor="address" className="font-body text-xs tracking-widest text-muted-foreground">
              العنوان
            </Label>
            <Input
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="عنوانك"
              className="mt-2 bg-secondary border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
              required
              maxLength={300}
            />
          </div>

          <div>
            <Label htmlFor="phone" className="font-body text-xs tracking-widest text-muted-foreground">
              رقم الهاتف
            </Label>
            <Input
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="رقم هاتفك"
              className="mt-2 bg-secondary border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
              required
              maxLength={30}
            />
          </div>

          <div className="bg-secondary/50 p-3 rounded-sm border border-border">
            <p className="font-body text-xs text-muted-foreground">
              <span className="text-primary">المنتج المختار:</span> {product?.name}
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gold-gradient text-primary-foreground font-body text-xs tracking-[0.3em] py-3 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? "جاري الإرسال..." : "إرسال طلب الحجز"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default OrderModal;
