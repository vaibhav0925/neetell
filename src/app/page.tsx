import Hero from "./components/Hero";
import LogoTicker from "./components/LogoTicker";
import { Testimonials } from "./components/Testimonials";


export default function Home() {
  return (
    <div>
      <Hero/>
      <LogoTicker/>
      <Testimonials/>
    </div>
  );
}
