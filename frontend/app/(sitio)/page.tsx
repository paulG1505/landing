import { Approach } from '@/features/approach';
import { Contact } from '@/features/contact';
import { Pricing } from '@/features/pricing';
import { Products } from '@/features/products';
import { ScrollToAnchor } from '@/shared/components/providers/ScrollToAnchor';
import '../home.css';

export default function Home() {
  return (
    <>
      <ScrollToAnchor />
      <Products />
      <Approach />
      <Pricing />
      <Contact />
    </>
  );
}
