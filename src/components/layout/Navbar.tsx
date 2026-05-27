import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Twitter, Linkedin, Instagram, Youtube, ChevronDown, Sun, Moon, Link as LinkIcon } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { cn } from '@/utils/cn';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

const servicesDropdown = [
  { name: 'Core Services', nameKey: 'nav.services', href: '#', isHeader: true },
  { name: 'SEO Services', href: '/services/seo-services' },
  { name: 'AI Automation Services', href: '/services/ai-automation' },
  { name: 'Website Design & Development', href: '/services/web-design-development' },
];

const workDropdown = [
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Clients', href: '#' },
  { name: 'Industries', href: '#' },
  { name: 'White Papers', href: '#' },
  { name: 'Client Satisfaction', href: '#' },
];

const aboutDropdown = [
  { name: 'About Us', href: '/about#about-us' },
  { name: 'Awards', href: '/about#awards' },
  { name: 'Careers', href: '/about#careers' },
  { name: 'Team', href: '/about#team' },
];

const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/mentoraod', label: 'Twitter', color: '#1DA1F2' },
  { icon: Linkedin, href: 'https://linkedin.com/company/mentoraod', label: 'LinkedIn', color: '#0A66C2' },
  { icon: Instagram, href: 'https://instagram.com/mentoraod', label: 'Instagram', color: '#E1306C' },
  { icon: Youtube, href: 'https://youtube.com/@mentoraod', label: 'YouTube', color: '#FF0000' },
  // Instagram Threads (using Instagram icon)
  { icon: Instagram, href: 'https://www.threads.net/@mentor_aod', label: 'Threads', color: '#E1306C' },
  // Cylex (generic link icon)
  { icon: LinkIcon, href: 'https://web2.cylex.de/admin/edit-company/company-dashboard/17189169?msource=mainmenu', label: 'Cylex', color: '#4A90E2' },
  // WIW (Wer liefert was) generic link
  { icon: LinkIcon, href: 'https://www.wlw.de/en/company-editor/48d66ac2-3de6-4400-8749-61c3dca5455b/basic-info', label: 'WIW', color: '#4A90E2' },
  // Clutch Good Firms
  { icon: LinkIcon, href: 'https://clutch.co/profile/mentor-aod-growth-systems', label: 'Clutch', color: '#4A90E2' },
];

function NavItem({ item, location }: { item: any; location: any }) {
  const [isOpen, setIsOpen] = useState(false);

  if (item.dropdown) {
    return (
      <div
        className="relative group"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <Link
          to={item.href}
          className={cn(
            'flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-all duration-200',
            location.pathname === item.href
              ? 'text-cyan-400 bg-cyan-500/10'
              : 'text-gray-400 dark:text-gray-400 hover:text-white hover:bg-white/5'
          )}
        >
          {item.name}
          <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
        </Link>
        <div
          className={cn(
            'absolute left-0 mt-0 w-64 rounded-md shadow-lg bg-white dark:bg-[#020817] border border-gray-200 dark:border-white/10 overflow-hidden transition-all duration-200 z-50',
            isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
          )}
        >
          <div className="py-2 flex flex-col">
            {item.dropdown.map((subItem: any, idx: number) =>
              subItem.isHeader ? (
                <div
                  key={idx}
                  className="px-4 py-2 text-xs font-semibold text-cyan-500 bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/5 mb-1"
                >
                  {subItem.name}
                </div>
              ) : (
                <Link
                  key={idx}
                  to={subItem.href}
                  className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-black dark:hover:text-white transition-colors"
                >
                  {subItem.name}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link
      to={item.href}
      className={cn(
        'px-3 py-2 text-sm font-medium rounded-md transition-all duration-200',
        location.pathname === item.href
          ? 'text-cyan-400 bg-cyan-500/10'
          : 'text-gray-400 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5'
      )}
    >
      {item.name}
    </Link>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const navigation = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.services'), href: '/services', dropdown: servicesDropdown },
    { name: t('nav.process'), href: '/process' },
    { name: t('nav.work'), href: '/case-studies', dropdown: workDropdown },
    { name: t('nav.blog'), href: '/blog' },
    { name: t('nav.about'), href: '/about', dropdown: aboutDropdown },
    { name: t('nav.faq'), href: '/faq' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 dark:bg-[#020817]/90 backdrop-blur-xl border-b border-gray-200 dark:border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.15)] py-3'
          : 'bg-transparent py-5'
      )}
    >
      <Container>
        <nav className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="focus-visible:outline-none rounded-sm group">
              <span className="font-black text-2xl tracking-tight text-gray-900 dark:text-white group-hover:opacity-90 transition-opacity">
                Mentor{' '}
                <span style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  AOD
                </span>
              </span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>

          {/* Desktop nav */}
          <div className="hidden lg:flex lg:items-center lg:gap-1">
            {navigation.map((item) => (
              <NavItem key={item.name} item={item} location={location} />
            ))}

            {/* Social Links */}
            <div className="flex items-center gap-1 ml-4 pl-4 border-l border-gray-200 dark:border-white/10">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  className="p-1.5 rounded-md text-gray-500 hover:text-white transition-all duration-200 hover:scale-110 hover:bg-white/5"
                  onMouseEnter={(e) => (e.currentTarget.style.color = color)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '')}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            {/* Language Switcher */}
            <div className="flex items-center gap-1 ml-3 pl-3 border-l border-gray-200 dark:border-white/10">
              <button
                onClick={() => setLanguage('en')}
                className={cn(
                  'px-2 py-1 rounded text-xs font-bold transition-all duration-200',
                  language === 'en'
                    ? 'bg-cyan-500 text-white'
                    : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10'
                )}
                title="English"
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('de')}
                className={cn(
                  'px-2 py-1 rounded text-xs font-bold transition-all duration-200',
                  language === 'de'
                    ? 'bg-cyan-500 text-white'
                    : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10'
                )}
                title="Deutsch"
              >
                DE
              </button>
            </div>

            {/* Dark/Light Toggle */}
            <button
              onClick={toggleTheme}
              className="ml-3 p-2 rounded-lg border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-all duration-200 hover:scale-105"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          {/* CTA */}
          <div className="hidden lg:flex flex-shrink-0">
            <Link to="/contact">
              <Button size="sm">{t('nav.cta')}</Button>
            </Link>
          </div>
        </nav>
      </Container>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-white/98 dark:bg-[#020817]/98 backdrop-blur-xl px-6 py-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-8">
            <span className="font-black text-2xl text-gray-900 dark:text-white">
              Mentor <span className="text-cyan-400">AOD</span>
            </span>
            <div className="flex items-center gap-3">
              {/* Mobile Language Switcher */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setLanguage('en')}
                  className={cn(
                    'px-2 py-1 rounded text-xs font-bold transition-all',
                    language === 'en' ? 'bg-cyan-500 text-white' : 'text-gray-500 dark:text-gray-400'
                  )}
                >EN</button>
                <button
                  onClick={() => setLanguage('de')}
                  className={cn(
                    'px-2 py-1 rounded text-xs font-bold transition-all',
                    language === 'de' ? 'bg-cyan-500 text-white' : 'text-gray-500 dark:text-gray-400'
                  )}
                >DE</button>
              </div>
              {/* Mobile Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white">
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  to={item.href}
                  className={cn(
                    'block px-4 py-2 rounded-lg text-lg font-semibold transition-all',
                    location.pathname === item.href
                      ? 'text-cyan-400 bg-cyan-500/10'
                      : 'text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5'
                  )}
                >
                  {item.name}
                </Link>
                {item.dropdown && (
                  <div className="pl-8 flex flex-col gap-2 mt-2 border-l border-gray-200 dark:border-white/10 ml-6">
                    {item.dropdown.map((subItem: any, idx: number) => (
                      subItem.isHeader ? (
                        <span key={idx} className="text-xs font-semibold text-cyan-400 mt-2 mb-1">{subItem.name}</span>
                      ) : (
                        <Link key={idx} to={subItem.href} className="text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                          {subItem.name}
                        </Link>
                      )
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Social Links */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/10">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">{t('nav.followUs')}</p>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 hover:text-white transition-all"
                  onMouseEnter={(e) => (e.currentTarget.style.color = color)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '')}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <Link to="/contact" className="block">
              <Button className="w-full" size="lg">{t('nav.cta')}</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
