import {
  Bot,
  Building2,
  Car,
  Code2,
  Globe,
  GraduationCap,
  Landmark,
  Layers,
  MessageCircle,
  Phone,
  Plane,
  Receipt,
  Search,
  Server,
  Shield,
  Signal,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Truck,
  Wrench,
} from 'lucide-react';

const map: Record<string, React.ComponentType<{ className?: string }>> = {
  'bot': Bot,
  'building': Building2,
  'car': Car,
  'code': Code2,
  'globe': Globe,
  'search': Search,
  'wrench': Wrench,
  'graduation-cap': GraduationCap,
  'landmark': Landmark,
  'layers': Layers,
  'message-circle': MessageCircle,
  'phone': Phone,
  'plane': Plane,
  'receipt': Receipt,
  'server': Server,
  'shield': Shield,
  'signal': Signal,
  'shopping-bag': ShoppingBag,
  'sparkles': Sparkles,
  'stethoscope': Stethoscope,
  'truck': Truck,
};

export default function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = map[name] ?? Sparkles;
  return <Cmp className={className} />;
}
