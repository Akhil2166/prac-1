import { motion } from 'framer-motion';
import { Play, Clock, BookOpen, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const articles = [
  {
    title: 'Invisalign vs. Braces: Which Is Right for You?',
    category: 'Orthodontics',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=250&fit=crop',
    type: 'article',
  },
  {
    title: 'How AI Is Revolutionizing Dental Diagnostics',
    category: 'Technology',
    readTime: '8 min watch',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=250&fit=crop',
    type: 'video',
  },
  {
    title: 'The Complete Guide to Porcelain Veneers',
    category: 'Cosmetic',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=250&fit=crop',
    type: 'article',
  },
  {
    title: 'Understanding Dental Implant Recovery',
    category: 'Implants',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=250&fit=crop',
    type: 'article',
  },
];

export default function Education() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="education" ref={ref} className="section-padding bg-gradient-to-b from-background to-gray-50 dark:to-gray-900/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4"
        >
          <div>
            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
              Learn & Explore
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-2">
              Dental <span className="gradient-text">Knowledge Hub</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Expert articles, videos, and guides to help you make informed decisions about your oral health.
            </p>
          </div>
          <a href="#" className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium hover:underline">
            View All Articles <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-4">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {article.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 text-emerald-600 ml-0.5" />
                    </div>
                  </div>
                )}
                <span className="absolute top-3 left-3 text-xs font-bold bg-white/90 dark:bg-gray-900/90 px-2 py-1 rounded-full">
                  {article.category}
                </span>
              </div>
              <h3 className="font-bold text-sm leading-tight mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {article.title}
              </h3>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                {article.type === 'video' ? <Play className="w-3 h-3" /> : <BookOpen className="w-3 h-3" />}
                <span>{article.readTime}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
