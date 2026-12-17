import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, Search, ShoppingBag, X } from 'lucide-react';
import { EthelLogoMark } from './BrandMark';
import { buildWhatsAppUrl, STORE_CONFIG } from '../data/catalog';
import { PageView } from '../types/shop';

interface NavbarProps {
  currentPage: PageView;
  cartCount: number;
  onNavigatePage: (page: PageView) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  cartCount,
  onNavigatePage,
  onNavigateSection,
  onOpenCart,
  onOpenSearch,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: { label: string; action: () => void; active?: boolean }[] = [
    {
      label: 'Home',
      active: currentPage === 'home',
      action: () => {
        onNavigatePage('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      label: 'Shop',
      active: currentPage === 'shop',
      action: () => onNavigatePage('shop'),
    },
    {
      label: 'Collections',
      action: () => onNavigateSection('collections'),
    },
    {
      label: 'About Us',
      action: () => onNavigateSection('about-ethel'),
    },
    {
      label: 'Reviews',
      action: () => onNavigateSection('reviews'),
    },
    {
      label: 'Contact',
      action: () => onNavigateSection('contact-footer'),
    },
  ];

  const handleMobileClick = (action: () => void) => {
    setMobileOpen(false);
    action();
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    'Hello Ethel Luxury Hair Studio, I would love to enquire about your luxury wigs.'
  );

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled || currentPage !== 'home'
            ? 'bg-[#FBF8F5]/95 backdrop-blur-md border-b border-[#B89352]/25 shadow-[0_4px_24px_rgba(38,24,26,0.05)]'
            : 'bg-[#FBF8F5]/82 backdrop-blur-sm border-b border-[#B89352]/12'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <button
            type="button"
            onClick={() => {
              onNavigatePage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="focus-visible:outline-2 focus-visible:outline-[#8F2D49] rounded cursor-pointer transition-transform active:scale-[0.98]"
            aria-label="Ethel Luxury Hair Studio Home"
          >
            <EthelLogoMark compact={false} />
          </button>

          {/* Center: Desktop Nav Links with animated gold underline indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A3538]"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`group relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer hover:text-[#8F2D49] ${
                  item.active ? 'text-[#8F2D49] font-semibold' : ''
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B89352] origin-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    item.active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Right: Phone, WhatsApp, Search, Shopping Bag */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={STORE_CONFIG.phoneHref}
              className="hidden xl:inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-[#26181A] border border-[#B89352]/35 rounded-full hover:border-[#B89352] hover:bg-[#F4ECE6]/70 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 tabular-nums"
              title="Call Ethel Luxury Hair Studio"
            >
              <Phone className="w-3.5 h-3.5 text-[#B89352]" />
              <span>{STORE_CONFIG.phoneDisplay}</span>
            </a>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1F7A4C] hover:bg-[#18633D] rounded-full transition-all active:scale-[0.97] whitespace-nowrap shrink-0 min-h-[38px]"
              aria-label="Chat with Ethel on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Us</span>
            </a>

            <button
              type="button"
              onClick={onOpenSearch}
              className="p-2.5 text-[#26181A] hover:text-[#8F2D49] hover:bg-[#F4ECE6] rounded-full transition-all active:scale-95 cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Search wigs"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative p-2.5 text-[#26181A] hover:text-[#8F2D49] hover:bg-[#F4ECE6] rounded-full transition-all active:scale-95 cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label={`Open shopping bag with ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#8F2D49] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums transition-transform duration-200">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2.5 text-[#26181A] hover:bg-[#F4ECE6] rounded-full transition-all active:scale-95 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Compact Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="animate-ethel-backdrop fixed inset-0 bg-[#26181A]/45 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile Navigation"
            className="animate-ethel-drawer relative w-[290px] max-w-[85vw] h-full bg-[#FBF8F5] border-l border-[#B89352]/25 shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#B89352]/20">
                <EthelLogoMark compact />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-[#26181A] hover:bg-[#F4ECE6] rounded-full min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleMobileClick(item.action)}
                    className={`text-left px-3.5 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px] cursor-pointer ${
                      item.active
                        ? 'bg-[#F4ECE6] text-[#8F2D49] font-semibold'
                        : 'text-[#26181A] hover:bg-[#F4ECE6]/70'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#B89352]/20 space-y-3">
              <a
                href={STORE_CONFIG.phoneHref}
                className="flex items-center gap-2.5 px-4 py-3 rounded-lg border border-[#B89352]/35 bg-white text-sm font-medium text-[#26181A] min-h-[44px] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#B89352]" />
                <span>{STORE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1F7A4C] text-white text-sm font-semibold min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
