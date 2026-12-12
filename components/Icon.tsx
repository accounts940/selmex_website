import {
  Boxes, Building2, Car, Cpu, Droplets, Globe, Hammer, Handshake, Layers, MessageCircle, Package, Pill, Printer, Ruler, ShieldCheck, Shirt,
  ShoppingBasket, Sofa, Stamp, Store, Truck, Wind, Zap,
  type LucideProps,
} from "lucide-react";

const map = {
  Boxes, Building2, Car, Cpu, Droplets, Globe, Hammer, Handshake, Layers, MessageCircle, Package, Pill, Printer, Ruler, ShieldCheck, Shirt,
  ShoppingBasket, Sofa, Stamp, Store, Truck, Wind, Zap,
};

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name as keyof typeof map] ?? Package;
  return <C {...props} />;
}
