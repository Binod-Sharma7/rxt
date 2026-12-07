
import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from './ToastProvider';

const CLOUDINARY_LOGO_URL =
  'https://res.cloudinary.com/jwoloh7i/image/upload/v1791999525/reforgedx/static/logo.png';

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Our Products' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/faq', label: 'FAQs' },
];

const DefaultAvatar = ({ name = '' }) => (
  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-xs font-semibold uppercase text-stone-700">
    {name.trim()
      ? name
          .trim()
          .split(' ')
          .map((part) => part[0])
          .slice(0, 2)
          .join('')
      : 'RX'}
  </div>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const { addToast } = useToast();

  const isAdmin = user?.role === 'admin';
  const isAuthRoute = ['/login', '/register', '/admin-login'].includes(location.pathname);
  const cartCount = cartItems.reduce((total, item) => total + Number(item.quantity || 0), 0);

  const visibleLinks = useMemo(() => {
    if (isAdmin) {
      return [
        { to: '/admin', label: 'Dashboard' },
        { to: '/admin/products', label: 'Products' },
        { to: '/admin/orders', label: 'Orders' },
      ];
    }

    return links;
  }, [isAdmin]);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await logout();
      addToast('Logout successful', 'success');
      setOpen(false);
      navigate('/');
    } catch {
      addToast('Logout failed. Please try again.', 'error');
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="ReforgedX home">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-stone-200 bg-white">
            <img
              src={CLOUDINARY_LOGO_URL}
              alt="ReforgedX Logo"
              className="h-full w-full object-contain"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
            />
          </div>

          <div className="min-w-0">
            <p className="text-base font-bold tracking-tight text-stone-900 sm:text-lg">
              ReforgedX <span className="font-medium text-emerald-700">Technologies</span>
            </p>
            <p className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-stone-500 min-[420px]:block">
              We see waste as a resource
            </p>
          </div>
        </Link>

        {!isAuthRoute ? (
          <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
            {visibleLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `site-nav-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        ) : null}

        {!isAuthRoute ? <div className="flex shrink-0 items-center gap-2">
          {!isAdmin && (
            <>
              <Link
                to="/products"
                aria-label="Search products"
                className="hidden h-10 w-10 items-center justify-center rounded-full text-stone-600 transition hover:bg-stone-100 hover:text-emerald-700 sm:flex"
              >
                <Search size={18} />
              </Link>

              <Link
                to="/cart"
                aria-label="Shopping cart"
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-stone-700 transition hover:bg-stone-100 hover:text-emerald-700"
              >
                <ShoppingBag size={18} />
                <span className="absolute -right-0.5 -top-0.5 min-w-5 rounded-full bg-emerald-600 px-1 py-0.5 text-center text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              </Link>
            </>
          )}

          {user ? (
            <>
              <Link
                to={isAdmin ? '/admin' : '/dashboard'}
                aria-label="Profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:border-emerald-300"
              >
                {user.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt="Profile avatar"
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <DefaultAvatar name={user.name || ''} />
                )}
              </Link>

              <button
                onClick={handleLogout}
                className="brand-btn brand-btn-secondary hidden sm:inline-flex"
                disabled={loggingOut}
              >
                <LogOut size={16} />
                {loggingOut ? 'Logging out...' : 'Logout'}
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="brand-btn brand-btn-secondary hidden sm:inline-flex"
            >
              Login
            </Link>
          )}

          <button
            onClick={() => setOpen((state) => !state)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 text-stone-700 transition hover:bg-stone-100 xl:hidden"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div> : null}
      </div>

      {!isAuthRoute && open && (
        <div id="mobile-navigation" className="border-t border-stone-200 bg-white px-4 py-4 shadow-lg xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {visibleLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-3 text-sm transition ${isActive ? 'bg-stone-100 font-semibold text-stone-900' : 'font-medium text-stone-600 hover:bg-stone-50 hover:text-stone-900'}`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {user ? (
              <button
                onClick={handleLogout}
                className="mt-2 inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-100"
                disabled={loggingOut}
              >
                <LogOut size={16} />
                {loggingOut ? 'Logging out...' : 'Logout'}
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-100"
              >
                <UserRound size={16} /> Login or create account
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
