import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import ProductShowcase from "@/components/home/ProductShowcase";
import Categories from "@/components/home/Categories";
import Manufacturing from "@/components/home/Manufacturing";
import CustomPrint from "@/components/home/CustomPrint";
import Industries from "@/components/home/Industries";
import Quote from "@/components/home/Quote";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <ProductShowcase />
      <FeaturedProducts eyebrow="Explore the range" later />
      <Categories />
      <Manufacturing />
      <CustomPrint />
      <Industries />
      <Quote />
    </>
  );
}
