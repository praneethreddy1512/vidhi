import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { products, categories, getBestSellers, getNewArrivals } from '@/data/products';

const Index = () => {
  const bestSellers = getBestSellers();
  const newArrivals = getNewArrivals();

  const heroSlides = [
    {
      id: 1,
      image: "https://d2d5n4ft74bagm.cloudfront.net/media/banners/42051191-d612-4092-b651-27bf6619c53d/1759329752.jpeg?w=2000&q=80",
      alt: "Snitch Fashion 1"
    },
    {
      id: 2,
      image: "https://d2d5n4ft74bagm.cloudfront.net/media/banners/82e7eae2-d230-4c96-a0c1-2f2571a7b39d/1763450575.jpeg?w=2000&q=80",
      alt: "Snitch Fashion 2"
    },
    {
      id: 3,
      image: "https://d2d5n4ft74bagm.cloudfront.net/media/banners/08b2b979-41bf-470f-bfd9-a1b727705031/1765536303.jpeg?w=2000&q=80",
      alt: "Snitch Fashion 3"
    },
    {
      id: 4,
      image: "https://d2d5n4ft74bagm.cloudfront.net/media/banners/c8a56676-4deb-4b3d-8e6e-f3006f48de3a/1765274880.jpeg?w=2000&q=80",
      alt: "Snitch Fashion 4"
    },
    {
      id: 5,
      image: "https://d2d5n4ft74bagm.cloudfront.net/media/banners/43a89432-c632-421b-ab08-099869b84fce/1765536762.jpeg?w=2000&q=80",
      alt: "Snitch Fashion 5"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-black selection:text-white">
      <Header />

      {/* Hero Section - SNITCH Style Multi-Slide */}
      <section className="relative w-full overflow-hidden bg-background pt-4 pb-8">
        <div className="w-full">
          <Carousel
            plugins={[
              Autoplay({
                delay: 3000,
                stopOnInteraction: false,
              }),
            ]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-1">
              {heroSlides.map((slide) => (
                <CarouselItem key={slide.id} className="pl-1 md:basis-1/2 lg:basis-1/3">
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Featured Categories - Dense Grid Style */}
      <section className="py-12">
        <div className="container-main">

          <div className="flex justify-center mb-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-widest text-center">
              Featured Categories
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-0.5">
            {categories.slice(0, 12).map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group relative aspect-[4/5] overflow-hidden cursor-pointer"
              >
                <Link to={`/shop?category=${category.id}`} className="block w-full h-full">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute bottom-4 left-0 right-0 text-center">
                    <h3 className="text-white font-display text-lg font-bold uppercase tracking-wider drop-shadow-md">
                      {category.name}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals - Carousel/Slider Style */}
      <section className="py-12 bg-[#F8F4F0]"> {/* Cream background for contrast */}
        <div className="container-main">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl text-black font-bold uppercase tracking-tight mb-2">
              New Drops
            </h2>
            <Link to="/shop?filter=new" className="text-sm font-bold uppercase tracking-widest underline text-black underline-offset-4">
              View All Products
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {newArrivals.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner / Manifesto */}
      <section className="py-32 bg-black text-white text-center">
        <div className="container-main max-w-4xl">
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase leading-tight mb-6">
            "Style is a way to say who you are without having to speak."
          </h2>
          <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-black rounded-none px-12 py-6 text-lg uppercase tracking-widest bg-transparent">
            <Link to="/about">Our Story</Link>
          </Button>
        </div>
      </section>

      {/* Best Sellers - Dark Theme */}
      <section className="py-20 md:py-32 bg-black text-white">
        <div className="container-main">
          <div className="flex justify-between items-center mb-10">
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tight text-white">
              Best Sellers
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {bestSellers.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} variant="dark" hideInfo />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
