import { ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, getFinalPrice } from '../services/pricing';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const isOutOfStock = (product.stock || 0) <= 0;
  const isAdmin = user?.role === 'admin';
  const image = product.images?.[0];
  const rating = Number(product.averageRating ?? product.rating);
  const hasRating = Number.isFinite(rating) && rating > 0 && rating <= 5;
  const reviewCount = Number(product.totalReviews ?? product.reviewCount ?? product.reviews);

  return (
    <article className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md">
      <div className="relative">
        <Link to={`/products/${product.id}`} className="block overflow-hidden bg-stone-100">
          {image ? (
            <img src={image} alt={product.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:aspect-[3/2]" />
          ) : (
            <div className="flex aspect-[4/3] items-center justify-center bg-stone-100 text-xs font-medium text-stone-500 sm:aspect-[3/2]">Image unavailable</div>
          )}
        </Link>
        <span className={`absolute right-2 top-2 rounded-full px-2 py-1 text-[10px] font-semibold shadow-sm ${isOutOfStock ? 'bg-white/95 text-stone-600' : 'bg-emerald-50/95 text-emerald-800'}`}>
            {isOutOfStock ? 'Sold out' : `${product.stock} in stock`}
        </span>
      </div>
      <div className="p-2.5 sm:p-4">
        <p className="truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700 sm:text-xs">{product.category}</p>
        <Link to={`/products/${product.id}`} className="mt-1.5 line-clamp-2 break-words text-sm font-semibold leading-snug text-stone-900 transition hover:text-emerald-700 sm:text-base">{product.name}</Link>
        {hasRating ? (
          <div className="mt-1.5 flex items-center gap-1" role="img" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
            <Star size={13} className="shrink-0 fill-emerald-700 text-emerald-700" aria-hidden="true" />
            <span className="text-xs font-semibold text-stone-700">{rating.toFixed(1)}</span>
            {Number.isFinite(reviewCount) && reviewCount > 0 ? <span className="truncate text-[10px] text-stone-500">({reviewCount})</span> : null}
          </div>
        ) : Number.isFinite(reviewCount) && reviewCount > 0 ? (
          <p className="mt-1.5 text-[10px] text-stone-500">{reviewCount} reviews</p>
        ) : null}
        <div className="mt-2.5 flex flex-col items-stretch gap-2 border-t border-stone-100 pt-2.5 min-[360px]:flex-row min-[360px]:items-center min-[360px]:justify-between min-[360px]:gap-1 sm:mt-3 sm:gap-2 sm:pt-3">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5">
            <p className="whitespace-nowrap text-[13px] font-bold leading-5 text-stone-900 sm:text-lg">{formatCurrency(getFinalPrice(product.price, product.discount))}</p>
            {product.discount ? <span className="text-[10px] font-semibold text-emerald-700">{product.discount}% off</span> : null}
          </div>
          {!isAdmin ? (
            <button
              type="button"
              onClick={() => addToCart(product)}
              disabled={isOutOfStock}
              aria-label={`Add ${product.name} to cart`}
              className={`brand-btn w-full shrink-0 rounded-xl px-2 py-2 min-[360px]:h-11 min-[360px]:w-11 min-[360px]:px-0 min-[360px]:py-0 sm:h-auto sm:w-auto sm:px-3 ${isOutOfStock ? 'bg-stone-100 text-stone-500' : 'brand-btn-primary'}`}
            >
              <ShoppingBag size={16} /> <span className="min-[360px]:hidden sm:inline">Add</span>
            </button>
          ) : <span className="rounded-full bg-stone-100 px-2 py-1.5 text-[10px] font-medium text-stone-600 sm:px-3 sm:py-2 sm:text-xs">Admin</span>}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
