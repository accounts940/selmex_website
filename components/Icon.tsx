import {
  Boxes, Car, Cpu, Droplets, Hammer, Handshake, Layers, Package, Pill, Shirt, ShoppingBasket, Stamp, Store, Truck,
  type LucideProps,
} from "lucide-react";

const map = { Boxes, Car, Cpu, Droplets, Hammer, Handshake, Layers, Package, Pill, Shirt, ShoppingBasket, Stamp, Store, Truck };

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name as keyof typeof map] ?? Package;
  return <C {...props} />;
}
