import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag, Star, Tag } from 'lucide-react';
import {
  createReview,
  getFavourites,
  getOrders,
  getProductById,
  getProductReviews,
  getProducts,
  toggleFavourite
} from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastProvider';
import { formatCurrency, getDiscountAmount, getFinalPrice } from '../services/pricing';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import StateCard from '../components/StateCard';

const ProductDetailsPage = () => {
  const { id, productId } = useParams();
  const resolvedProductId = productId || id;
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { addToast } = useToast();
  const token = localStorage.getItem('reforgedx-token');

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [saved, setSaved] = useState(false);
  const [reviewsData, setReviewsData] = useState({ reviews: [], averageRating: 0, totalReviews: 0 });
  const [reviewsError, setReviewsError] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [myOrders, setMyOrders] = useState([]);
  const [reviewForm, setReviewForm] = useState({ orderId: '', rating: 5, title: '', description: '' });
  const [reviewImages, setReviewImages] = useState([]);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [loadedProductId, setLoadedProductId] = useState('');
  const [productError, setProductError] = useState('');
  const loading = loadedProductId !== resolvedProductId;

  const eligibleDeliveredOrders = useMemo(
    () => myOrders.filter((order) => order.status === 'Delivered' && order.items?.some((item) => item.id === resolvedProductId)),
    [myOrders, resolvedProductId]
  );

  const refreshReviews = useCallback(() => {
    if (!resolvedProductId) return;
    getProductReviews(resolvedProductId)
      .then((response) => {
        setReviewsData(response.data || { reviews: [], averageRating: 0, totalReviews: 0 });
        setReviewsError('');
      })
      .catch((error) => setReviewsError(error.message || 'Could not load reviews.'));
  }, [resolvedProductId]);

  useEffect(() => {
    if (!resolvedProductId) return undefined;
    let active = true;
    getProductById(resolvedProductId)
      .then((productResponse) => {
        if (!active) return;
        const nextProduct = productResponse.data;
        setProduct(nextProduct);
        setProductError('');
        setActiveImage(nextProduct.images?.[0] || '');
        setQuantity(1);
        getProducts()
          .then((productsResponse) => {
            if (!active) return;
            setRelatedProducts((productsResponse.data || [])
              .filter((entry) => entry.id !== resolvedProductId && (!nextProduct.category || entry.category === nextProduct.category))
              .slice(0, 4));
          })
          .catch(() => {
            if (active) setRelatedProducts([]);
          });
      })
      .catch((error) => {
        if (active) {
          setProduct(null);
          setProductError(error.message || 'Could not load this product.');
        }
      })
      .finally(() => {
        if (active) setLoadedProductId(resolvedProductId);
      });

    refreshReviews();
    return () => { active = false; };
  }, [resolvedProductId, refreshReviews]);

  useEffect(() => {
    if (!user || user.role === 'admin') return undefined;
    let active = true;
    getFavourites(token).then((response) => {
      if (active) setSaved((response.data?.favourites || []).includes(resolvedProductId));
    }).catch(() => {
      if (active) setSaved(false);
    });

    getOrders(token).then((response) => {
      if (!active) return;
      const data = response.data || [];
      setMyOrders(data);
      const firstEligible = data.find((order) => order.status === 'Delivered' && order.items?.some((item) => item.id === resolvedProductId));
      if (firstEligible) setReviewForm((current) => ({ ...current, orderId: firstEligible.id }));
    }).catch(() => {
      if (active) setMyOrders([]);
    });
    return () => { active = false; };
  }, [token, user, resolvedProductId]);

  const handleSaveToggle = async () => {
    if (!user || user.role === 'admin') {
      addToast('Please login as a customer to save favourites', 'error');
      return;
    }

    try {
      const response = await toggleFavourite(product.id, token);
      const nowSaved = Boolean(response.data?.saved);
      setSaved(nowSaved);
      addToast(nowSaved ? 'Saved to favourites' : 'Removed from favourites', 'success');
    } catch (error) {
      addToast(error.message || 'Could not update favourites', 'error');
    }
  };

  const handleReviewSubmit = async (event) => {
    event.preventDefault();
    if (!reviewForm.orderId) {
      addToast('Select a delivered order to review this product', 'error');
      return;
    }

    const formData = new FormData();
    formData.append('productId', product.id);
    formData.append('orderId', reviewForm.orderId);
    formData.append('rating', String(reviewForm.rating));
    formData.append('title', reviewForm.title);
    formData.append('description', reviewForm.description);
    reviewImages.forEach((file) => formData.append('reviewImages', file));

    setReviewSubmitting(true);
    try {
      await createReview(formData, token);
      addToast('Review submitted for approval', 'success');
      setReviewForm((current) => ({ ...current, title: '', description: '' }));
      setReviewImages([]);
      refreshReviews();
    } catch (error) {
      addToast(error.message || 'Could not submit review', 'error');
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (loading) {
    return <StateCard title="Loading product" description="Fetching product details from the catalog." />;
  }
  if (!product) {
    return (
      <StateCard
        tone="error"
        title="Product unavailable"
        description={productError || 'This product could not be found.'}
        action={<Link to="/products" className="brand-btn brand-btn-primary">Back to products</Link>}
      />
    );
  }

  const canReview = user?.role === 'customer' && eligibleDeliveredOrders.length > 0;
  const isOutOfStock = (product.stock || 0) <= 0;
  const images = product.images || [];

  return (
    <div className="space-y-14">
      <Link to="/products" className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 transition hover:text-emerald-700">
        <ArrowLeft size={16} /> Back to products
      </Link>

      <section className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="space-y-3">
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
            {activeImage ? (
              <img src={activeImage} alt={product.name} className="aspect-square w-full object-cover sm:aspect-[5/4]" />
            ) : (
              <div className="flex aspect-square items-center justify-center text-sm text-stone-500">Image unavailable</div>
            )}
          </div>
          {images.length > 1 ? (
            <div className="grid grid-cols-4 gap-3">
              {images.map((image, index) => (
                <button key={image} type="button" onClick={() => setActiveImage(image)} aria-label={`View product image ${index + 1}`} aria-pressed={activeImage === image} className={`overflow-hidden rounded-xl border-2 transition ${activeImage === image ? 'border-emerald-500' : 'border-transparent'}`}>
                  <img src={image} alt="" className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.17em] text-emerald-700">{product.category}</p>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${isOutOfStock ? 'bg-stone-100 text-stone-600' : 'bg-emerald-50 text-emerald-800'}`}>
              {isOutOfStock ? 'Out of stock' : `${product.stock} available`}
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl">{product.name}</h1>
          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <p className="text-3xl font-semibold tracking-tight text-stone-900">{formatCurrency(getFinalPrice(product.price, product.discount))}</p>
            {product.discount ? <><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">Save {product.discount}%</span><span className="text-sm text-stone-500 line-through">{formatCurrency(product.price)}</span></> : null}
          </div>
          {product.discount ? <p className="mt-2 text-sm text-stone-600">You save {formatCurrency(getDiscountAmount(product.price, product.discount))}.</p> : null}
          <p className="mt-6 whitespace-pre-line text-sm leading-7 text-stone-600">{product.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3 border-y border-stone-200 py-5 text-sm">
            <div><dt className="text-xs uppercase tracking-[0.12em] text-stone-500">Dimensions</dt><dd className="mt-1 font-medium text-stone-800">{product.dimensions || 'Not specified'}</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.12em] text-stone-500">Available colors</dt><dd className="mt-1 font-medium text-stone-800">{product.colors?.join(', ') || 'Not specified'}</dd></div>
          </dl>

          {user?.role !== 'admin' ? (
            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="mr-auto text-sm font-medium text-stone-700">Quantity</span>
                <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((current) => Math.max(1, current - 1))} className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 text-stone-700 disabled:opacity-40"><Minus size={15} /></button>
                <span aria-live="polite" className="min-w-8 text-center font-semibold text-stone-900">{quantity}</span>
                <button type="button" aria-label="Increase quantity" disabled={quantity >= Number(product.stock || 0)} onClick={() => setQuantity((current) => Math.min(Number(product.stock || 0), current + 1))} className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 text-stone-700 disabled:opacity-40"><Plus size={15} /></button>
              </div>
              <button
                type="button"
                onClick={() => Array.from({ length: quantity }).forEach(() => addToCart(product))}
                disabled={isOutOfStock}
                className="brand-btn brand-btn-primary w-full"
              >
                <ShoppingBag size={17} /> {isOutOfStock ? 'Out of stock' : 'Add to cart'}
              </button>
              <button type="button" onClick={handleSaveToggle} className={`brand-btn w-full ${saved ? 'border border-emerald-200 bg-emerald-50 text-emerald-800' : 'brand-btn-secondary'}`}>
                <Heart size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved to favourites' : 'Save to favourites'}
              </button>
            </div>
          ) : null}

          <div className="mt-6 flex items-center gap-2 text-sm text-stone-600">
            <Tag size={15} className="text-emerald-700" />
            Popularity: {product.popularity ?? 0}
            <span className="mx-1 text-stone-300">·</span>
            <Star size={15} className="text-emerald-700" fill="currentColor" />
            {reviewsData.averageRating || 0} / 5 ({reviewsData.totalReviews || 0})
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <SectionHeading eyebrow="Customer feedback" title="Product reviews" description="Reviews shared by customers after their orders." />
        {reviewsError ? <StateCard tone="error" title="Unable to load reviews" description={reviewsError} /> : null}
        {!reviewsError && reviewsData.reviews.length === 0 ? <StateCard title="No approved reviews yet" description="Customer reviews will appear here after they are approved." /> : null}
        <div className="grid gap-4 md:grid-cols-2">
          {reviewsData.reviews.map((review) => (
            <article key={review.id || review._id} className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex items-center gap-3">
                {review.customerProfileImage ? <img src={review.customerProfileImage} alt="" className="h-10 w-10 rounded-full object-cover" /> : <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-xs font-semibold text-stone-700">{(review.customerName || 'RX').split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</div>}
                <div>
                  <p className="text-sm font-semibold text-stone-900">{review.customerName || 'Customer'}</p>
                  <p className="text-xs text-stone-500">{review.reviewedAt ? new Date(review.reviewedAt).toLocaleDateString() : ''}</p>
                </div>
              </div>
              <div className="mt-3 flex gap-1 text-emerald-700" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={15} fill={index < Number(review.rating || 0) ? 'currentColor' : 'none'} />)}
              </div>
              {review.title ? <h3 className="mt-3 font-semibold text-stone-900">{review.title}</h3> : null}
              {review.description ? <p className="mt-2 text-sm leading-6 text-stone-600">{review.description}</p> : null}
              {review.images?.length ? <div className="mt-3 flex flex-wrap gap-2">{review.images.map((image) => <img key={image} src={image} alt="Customer review" loading="lazy" className="h-16 w-16 rounded-lg object-cover" />)}</div> : null}
            </article>
          ))}
        </div>
      </section>

      {canReview ? (
        <section className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-8">
          <h2 className="text-xl font-semibold text-stone-900">Share your experience</h2>
          <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5 text-sm font-medium text-stone-700">Delivered order
                <select value={reviewForm.orderId} onChange={(event) => setReviewForm((current) => ({ ...current, orderId: event.target.value }))} className="brand-field">
                  {eligibleDeliveredOrders.map((order) => <option key={order.id} value={order.id}>{order.id}</option>)}
                </select>
              </label>
              <label className="block space-y-1.5 text-sm font-medium text-stone-700">Rating
                <select value={reviewForm.rating} onChange={(event) => setReviewForm((current) => ({ ...current, rating: Number(event.target.value) }))} className="brand-field">
                  {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value} Star{value > 1 ? 's' : ''}</option>)}
                </select>
              </label>
            </div>
            <label className="block space-y-1.5 text-sm font-medium text-stone-700">Review title
              <input value={reviewForm.title} onChange={(event) => setReviewForm((current) => ({ ...current, title: event.target.value }))} className="brand-field" />
            </label>
            <label className="block space-y-1.5 text-sm font-medium text-stone-700">Review
              <textarea rows={4} value={reviewForm.description} onChange={(event) => setReviewForm((current) => ({ ...current, description: event.target.value }))} className="brand-field min-h-28 resize-y" />
            </label>
            <label className="block space-y-1.5 text-sm font-medium text-stone-700">Images (optional)
              <input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={(event) => setReviewImages(Array.from(event.target.files || []))} className="block w-full text-sm text-stone-600 file:mr-4 file:rounded-full file:border-0 file:bg-emerald-50 file:px-4 file:py-2 file:font-semibold file:text-emerald-800 hover:file:bg-emerald-100" />
            </label>
            <button type="submit" disabled={reviewSubmitting} className="brand-btn brand-btn-primary">{reviewSubmitting ? 'Submitting...' : 'Submit review'}</button>
          </form>
        </section>
      ) : null}

      {user?.role === 'customer' && !canReview ? <StateCard title="Review unavailable" description="You can review this product after a delivered order." /> : null}

      {relatedProducts.length ? (
        <section className="space-y-6">
          <SectionHeading eyebrow="Keep exploring" title="More from this collection" />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {relatedProducts.map((related) => <ProductCard key={related.id} product={related} />)}
          </div>
        </section>
      ) : null}
    </div>
  );
};

export default ProductDetailsPage;
