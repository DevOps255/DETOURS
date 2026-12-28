import { Cards } from "@/components/cards";
import { getDestinations } from "@/lib/data";
export default async function Page() {
  const destinations = await getDestinations();
  return <section className="section page"><h1 className="section__title">Nos destinations</h1><Cards items={destinations} /></section>;
}
