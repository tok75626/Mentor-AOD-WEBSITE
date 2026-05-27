import React from 'react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface Subservice {
  title: string;
  description: string;
  link: string;
  image: string;
}

interface ServiceGridProps {
  title: string;
  subtitle: string;
  services: Subservice[];
}

/** Renders SVG text arranged in a circle around a central image */
function CircularLabel({ text, radius = 72 }: { text: string; radius?: number }) {
  const size = (radius + 20) * 2;
  const cx = size / 2;
  const cy = size / 2;
  const id = `textPath-${text.replace(/\s/g, '-').toLowerCase()}`;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0">
      <defs>
        <path
          id={id}
          d={`M ${cx},${cy - radius} A ${radius},${radius} 0 1,1 ${cx - 0.01},${cy - radius}`}
        />
      </defs>
      <text
        className="fill-cyan-400 dark:fill-cyan-400"
        style={{ fill: '#06b6d4', fontSize: 11, fontWeight: 700, letterSpacing: 2 }}
      >
        <textPath href={`#${id}`} startOffset="0%">
          {text.toUpperCase()} ★ {text.toUpperCase()} ★{' '}
        </textPath>
      </text>
    </svg>
  );
}

export function ServiceGrid({ title, subtitle, services }: ServiceGridProps) {
  return (
    <div className="py-24 bg-white/5 dark:bg-white/5">
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              className="group relative p-8 bg-white dark:bg-[#020817] border border-gray-200 dark:border-white/10 rounded-2xl hover:border-cyan-500/50 transition-all duration-300 shadow-sm hover:shadow-xl dark:hover:shadow-cyan-500/10 text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ scale: 1.02, y: -4 }}
            >
              {/* Circular animated image badge */}
              <div className="circular-text-wrap mx-auto mb-6">
                {/* Spinning text ring */}
                <div className="spin-slow absolute inset-0">
                  <CircularLabel text={service.title} />
                </div>
                {/* Center image */}
                <div className="circle-icon">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-24 h-24 rounded-full object-cover border-2 border-cyan-500/40 shadow-lg shadow-cyan-500/20"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-2 border-cyan-500/40 flex items-center justify-center">
                      <span className="text-3xl">⚡</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-cyan-400 dark:group-hover:text-cyan-400 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed text-sm">
                {service.description}
              </p>

              {/* CTA */}
              <Link
                to={service.link}
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-500 group-hover:text-cyan-400 transition-colors"
              >
                Learn More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              {/* Bottom glow line */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 group-hover:w-3/4 transition-all duration-500 rounded-full" />
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}
