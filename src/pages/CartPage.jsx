import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProducts } from '../services/api';
import { formatCurrency, getFinalPrice } from '../services/pricing';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StateCard from '../components/StateCard';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();
  const [catalog, setCatalog] = useState([]);
  const [catalogError, setCatalogError] = useState('');

  useEffect(() => {
    getProducts()
      .then((response) => {
        setCatalog(response.data || []);
        setCatalogError('');
      })
      .catch((error) => setCatalogError(error.message || 'Could not refresh current product prices.'));
  }, []);

  const resolvedCartItems = useMemo(() => cartItems.map((item) => {
    const latestProduct = catalog.find((product) => product.id === item.id);
    return latestProduct ? { ...item, ...latestProduct, quantity: item.quantity } : item;
  }), [cartItems, catalog]);

  const subtotal = resolvedCartItems.reduce((sum, item) => sum + getFinalPrice(item.price, item.discount) * item.quantity, 0);

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Your selection" title="Shopping cart" description="Review your items and quantities before continuing to checkout." />
      <div className="space-y-5">
        {catalogError ? <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-stone-700">{catalogError} Saved cart prices are shown until the catalog is available.</p> : null}
        {cartItems.length === 0 ? (
          <StateCard
            title="Your cart is empty"
            description="Explore the catalog and add a product when something catches your eye."
            icon={<ShoppingBag size={22} className="text-emerald-700" />}
            action={<Link to="/products" className="brand-btn brand-btn-primary">Browse products</Link>}
          />
        ) : (
          <div className="space-y-5">
            <div className="space-y-4">
              {resolvedCartItems.map((item) => (
                <article key={item.id} className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
                  <Link to={`/products/${item.id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-stone-100 sm:h-28 sm:w-28">
                    {item.images?.[0] ? <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover" /> : <span className="flex h-full items-center justify-center text-xs text-stone-500">No image</span>}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-700">{item.category}</p>
                    <Link to={`/products/${item.id}`} className="mt-1 block font-semibold text-stone-900 hover:text-emerald-700">{item.name}</Link>
                    <p className="mt-2 text-sm text-stone-600">{formatCurrency(getFinalPrice(item.price, item.discount))} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button aria-label={`Decrease quantity of ${item.name}`} onClick={() => updateQuantity(item.id, item.quantity - 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:border-emerald-400 hover:text-emerald-700"><Minus size={15} /></button>
                    <span className="min-w-8 text-center text-sm font-semibold text-stone-900">{item.quantity}</span>
                    <button aria-label={`Increase quantity of ${item.name}`} onClick={() => updateQuantity(item.id, item.quantity + 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:border-emerald-400 hover:text-emerald-700"><Plus size={15} /></button>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:w-36 sm:flex-col sm:items-end">
                    <p className="font-semibold text-stone-900">{formatCurrency(getFinalPrice(item.price, item.discount) * item.quantity)}</p>
                    <button type="button" onClick={() => removeFromCart(item.id)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 transition hover:text-rose-700"><Trash2 size={14} /> Remove</button>
                  </div>
                </article>
              ))}
            </div>
            <div className="flex flex-col gap-5 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Order subtotal</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-stone-900">{formatCurrency(subtotal)}</p>
                <p className="mt-1 text-xs text-stone-500">Shipping and final order details are confirmed at checkout.</p>
              </div>
              <button onClick={() => navigate('/checkout')} className="brand-btn brand-btn-primary w-full sm:w-auto">Proceed to checkout <ShoppingBag size={16} /></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
