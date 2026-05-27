import { motion } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

const posts = [
  {
    title: 'The Future of AI Automation in B2B Operations',
    excerpt: 'Discover how artificial intelligence is transforming legacy operations into streamlined, data-driven workflows.',
    date: 'Oct 12, 2026',
    category: 'AI Automation'
  },
  {
    title: 'Technical SEO: Beyond the Basics',
    excerpt: 'An deep dive into crawl budgets, schema architecture, and deterministic ranking improvements.',
    date: 'Sep 28, 2026',
    category: 'SEO Consulting'
  },
  {
    title: 'Headless Commerce for Enterprise Scaling',
    excerpt: 'Why decoupled architectures provide the ultimate flexibility for global market expansion.',
    date: 'Sep 15, 2026',
    category: 'Web Development'
  }
];

export default function Blog() {
  return (
    <div className="min-h-screen pt-24 pb-32">
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionHeading
            title="Insights & Engineering"
            subtitle="Deep technical dives into enterprise systems, automation, and scalable digital architectures."
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {posts.map((post, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl border border-white/10 bg-white/5 flex flex-col cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {post.category}
                </span>
                <span className="text-xs text-gray-500">{post.date}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{post.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">{post.excerpt}</p>
              <div className="text-sm font-semibold text-cyan-400 mt-auto">Read Article &rarr;</div>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}
