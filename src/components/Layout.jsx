import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { SiteAssetsProvider } from '../context/SiteAssetsContext';

const Layout = () => {
  const { pathname } = useLocation();
  const isAuthRoute = ['/login', '/register', '/admin-login'].includes(pathname);

  return (
    <SiteAssetsProvider>
      <div className="min-h-screen bg-stone-50 text-stone-800">
        <Navbar />
        <main className={`mx-auto min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8 ${isAuthRoute ? 'auth-main py-5 sm:py-8' : 'pb-16 pt-8 sm:pb-20 sm:pt-10'}`}>
          <Outlet />
        </main>
        <Footer compact={isAuthRoute} />
      </div>
    </SiteAssetsProvider>
  );
};

export default Layout;
