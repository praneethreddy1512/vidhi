import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  index?: number;
  variant?: 'default' | 'dark';
  hideInfo?: boolean;
}

export const ProductCard = ({ product, index = 0, variant = 'default', hideInfo = false }: ProductCardProps) => {
  const { isInWishlist, toggleItem } = useWishlist();
  const { addItem } = useCart();
  const isWishlisted = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
      category: product.category,
    });
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
      size: product.sizes[0],
      color: product.colors[0].name,
    });
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="card-product rounded-none border-none shadow-none">
          {/* Image Container */}
          <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />

            {/* Badges - Minimalist */}
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {product.isNew && (
                <span className="px-2 py-1 bg-white text-black text-[10px] font-bold uppercase tracking-wider border border-black">
                  New
                </span>
              )}
              {discount > 0 && (
                <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${variant === 'dark' ? 'bg-white text-black' : 'bg-black text-white'
                  }`}>
                  -{discount}%
                </span>
              )}
            </div>

            {/* Wishlist Button - Minimal */}
            <button
              className={`absolute top-2 right-2 p-2 hover:scale-110 transition-transform ${variant === 'dark' ? 'text-white' : 'text-black'
                }`}
              onClick={handleWishlistClick}
            >
              <Heart className={`h-5 w-5 ${isWishlisted ? (variant === 'dark' ? 'fill-white' : 'fill-black') : ''}`} strokeWidth={1.5} />
            </button>

            {/* Quick Add - Slide Up on Hover */}
            <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <Button
                variant="default"
                className="w-full bg-white text-black hover:bg-black hover:text-white rounded-none border-t border-black font-bold uppercase tracking-wider h-12"
                onClick={handleQuickAdd}
              >
                Quick Add
              </Button>
            </div>
          </div>

          {/* Product Info - Minimal */}
          {!hideInfo && (
            <div className="pt-3 pb-1 px-2 bg-white">
              <div className="flex justify-between items-start">
                <h3 className={`font-display text-sm md:text-base font-bold uppercase leading-tight group-hover:underline underline-offset-4 ${variant === 'dark' ? 'text-white' : 'text-black'
                  }`}>
                  {product.name}
                </h3>
              </div>

              <div className="flex items-center gap-2 mt-1 bg-">
                <span className={`font-medium text-sm ${variant === 'dark' ? 'text-white' : 'text-black'}`}>
                  ₹{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-gray-500 line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </Link>
    </motion.div >
  );
};
