import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { useTheme } from '../context/ThemeContext';

export default function Layout() {
  const { isDark } = useTheme();

  return (
    <div
      className={`min-h-screen flex flex-col relative transition-colors duration-300 ${
        isDark
          ? 'text-gray-200 bg-[#020817]'
          : 'text-gray-800 bg-gray-50'
      }`}
    >
      {/* Animated background — only shown in dark mode */}
      {isDark && (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 20% 50%, rgba(6,182,212,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(138,43,226,0.08) 0%, transparent 60%), radial-gradient(ellipse at 50% 80%, rgba(255,0,255,0.05) 0%, transparent 60%)',
            }}
          />
          <div className="star-field" />
        </div>
      )}

      {/* Light mode subtle background */}
      {!isDark && (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 20% 50%, rgba(6,182,212,0.04) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(138,43,226,0.04) 0%, transparent 60%)',
            }}
          />
        </div>
      )}

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
