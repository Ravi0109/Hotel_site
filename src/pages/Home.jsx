import Hero from "../Components/Hero";
import Features from "../Components/Features";
import PopularDestinations from "../Components/PopularDestinations";
import Stats from "../Components/Stats";
import Testimonials from "../Components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <PopularDestinations />
      <Stats />
      <Testimonials />
    </>
  );
}