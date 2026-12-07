import { NavLink, useLocation } from 'react-router-dom';

const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/reviews', label: 'Reviews' }
];

const AdminSidebar = ({ counts }) => {
  const location = useLocation();

  return (
    <aside className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
      <p className="px-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Workspace</p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1">
        {links.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={`dashboard-nav-link ${isActive ? 'active' : ''}`}
            >
              <span>{item.label}</span>
              {item.to === '/admin/orders' || item.to === '/admin/reviews' ? (
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${isActive ? 'bg-white/15 text-white' : 'bg-stone-100 text-stone-700'}`} aria-label={`${item.label} count`}>
                  {item.to === '/admin/orders' ? counts.orders : counts.reviews}
                </span>
              ) : null}
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
};

export default AdminSidebar;
