import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { Twitter, Linkedin, Instagram, Youtube, Link as LinkIcon } from 'lucide-react';

const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/mentor-aod', label: 'Twitter', color: '#1DA1F2' },
  { icon: Linkedin, href: 'https://linkedin.com/company/mentor-aod', label: 'LinkedIn', color: '#0A66C2' },
  { icon: Instagram, href: 'https://instagram.com/mentor-aod', label: 'Instagram', color: '#E1306C' },
  { icon: Youtube, href: 'https://youtube.com/@mentor-aod', label: 'YouTube', color: '#FF0000' },
  // Instagram Threads (using Instagram icon)
  { icon: Instagram, href: 'https://www.threads.net/@mentor_aod', label: 'Threads', color: '#E1306C' },
  // Cylex (generic link icon)
  { icon: LinkIcon, href: 'https://web2.cylex.de/admin/edit-company/company-dashboard/17189169?msource=mainmenu', label: 'Cylex', color: '#4A90E2' },
  // WIW (Wer liefert was)
  { icon: LinkIcon, href: 'https://www.wlw.de/en/company-editor/48d66ac2-3de6-4400-8749-61c3dca5455b/basic-info', label: 'WIW', color: '#4A90E2' },
  // Clutch Good Firms
  { icon: LinkIcon, href: 'https://clutch.co/profile/mentor-aod-growth-systems', label: 'Clutch', color: '#4A90E2' },
  // GoodFirms
  { icon: LinkIcon, href: 'https://www.goodfirms.co/company/mentor-aod', label: 'GoodFirms', color: '#4A90E2' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-16 text-white" style={{ background: 'rgba(2,8,23,0.95)' }}>
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <Link to="/" className="inline-block mb-5">
              <span className="font-black text-2xl tracking-tight">
                Mentor{' '}
                <span style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  AOD
                </span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Germany-focused enterprise digital systems agency providing scalable SEO, Web Design, and AI Automation for growth-driven businesses.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-600 transition-all hover:scale-110"
                  style={{ border: `1px solid ${color}30`, background: `${color}10` }}
                  onMouseEnter={e => (e.currentTarget.style.color = color)}
                  onMouseLeave={e => (e.currentTarget.style.color = '')}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-5">Services</h3>
            <ul className="space-y-3">
              {[
                { label: 'SEO Systems', href: '/services/seo' },
                { label: 'Web Development', href: '/services/web-development' },
                { label: 'AI Automation', href: '/services/ai-automation' },
              ].map(item => (
                <li key={item.href}>
                  <Link to={item.href} className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-5">Company</h3>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Our Process', href: '/process' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Contact', href: '/contact' },
              ].map(item => (
                <li key={item.href}>
                  <Link to={item.href} className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-5">Legal</h3>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms of Service', 'GDPR Compliance', 'Impressum'].map(item => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-600 text-sm">
          <p>© {new Date().getFullYear()} Mentor AOD. Enterprise Digital Systems. All rights reserved.</p>
          <p>Engineered in Germany 🇩🇪</p>
        </div>
      </Container>
    </footer>
  );
}
