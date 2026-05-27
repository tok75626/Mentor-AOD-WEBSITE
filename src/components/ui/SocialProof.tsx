import { motion } from 'framer-motion';
import { ExternalLink, BadgeAlert, BadgeCheck } from 'lucide-react';

const platforms = [
  { name: 'Clutch', url: 'https://clutch.co/profile/mentor-aod-growth-systems', status: 'Successful' },
  { name: 'Trustpilot', url: 'https://www.trustpilot.com/review/mentoraod.com', status: 'Successful' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/mentoraod/', status: 'Successful' },
  { name: 'Sortlist', url: 'https://app.sortlist.com/mentor-aod/', status: 'Successful' },
  { name: 'Crunchbase', url: 'https://www.crunchbase.com/organization/mentor-aod', status: 'Successful' },
  { name: 'GoodFirms', url: 'https://www.goodfirms.co/company/mentor-aod', status: 'Successful' },
  { name: 'Instagram', url: 'https://www.instagram.com/mentoraod/', status: 'Successful' },
  { name: 'Facebook', url: 'https://www.facebook.com/1108745562321111/', status: 'Successful' },
  { name: 'Threads', url: 'https://www.threads.com/@mentoraod?igshid=NTc4MTIwNjQ2YQ==', status: 'Successful' },
  { name: 'Yelp', url: 'https://www.yelp.com/biz/mentor-aod-bad-honnef', status: 'Pending' },
  { name: 'Das Telefonbuch', url: 'https://www.dastelefonbuch.de/', status: 'Pending' },
  { name: 'Yellow Pages', url: 'https://www.gelbeseiten.de/', status: 'Pending' },
  { name: 'DesignRush', url: 'https://www.designrush.com/user/my-agency', status: 'Pending' },
  { name: 'TikTok', url: '#', status: 'Pending' },
];

export const SocialProof = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-neon-cyan/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Trusted Across the <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">Digital Ecosystem</span>
          </motion.h2>
          <p className="text-xl text-gray-400">Verified reviews and presence on top enterprise platforms.</p>
        </div>

        {/* Marquee Container */}
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-marquee whitespace-nowrap flex items-center py-4">
            {platforms.map((platform, index) => (
              <a
                key={`${platform.name}-${index}`}
                href={platform.status === 'Successful' ? platform.url : '#'}
                target={platform.status === 'Successful' ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className={`mx-4 flex items-center gap-3 px-8 py-4 rounded-2xl glass-card transition-all duration-300 hover:scale-105 neon-border group/card ${platform.status === 'Pending' ? 'opacity-60 grayscale hover:grayscale-0' : ''}`}
              >
                <span className="text-lg font-semibold text-white">{platform.name}</span>
                {platform.status === 'Successful' ? (
                  <BadgeCheck className="w-5 h-5 text-neon-cyan drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                ) : (
                  <BadgeAlert className="w-5 h-5 text-gray-500" />
                )}
                <ExternalLink className="w-4 h-4 text-gray-400 opacity-0 group-hover/card:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>

          <div className="absolute top-0 animate-marquee whitespace-nowrap flex items-center py-4" style={{ transform: 'translateX(100%)' }}>
            {platforms.map((platform, index) => (
              <a
                key={`dup-${platform.name}-${index}`}
                href={platform.status === 'Successful' ? platform.url : '#'}
                target={platform.status === 'Successful' ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className={`mx-4 flex items-center gap-3 px-8 py-4 rounded-2xl glass-card transition-all duration-300 hover:scale-105 neon-border group/card ${platform.status === 'Pending' ? 'opacity-60 grayscale hover:grayscale-0' : ''}`}
              >
                <span className="text-lg font-semibold text-white">{platform.name}</span>
                {platform.status === 'Successful' ? (
                  <BadgeCheck className="w-5 h-5 text-neon-cyan drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                ) : (
                  <BadgeAlert className="w-5 h-5 text-gray-500" />
                )}
                <ExternalLink className="w-4 h-4 text-gray-400 opacity-0 group-hover/card:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
