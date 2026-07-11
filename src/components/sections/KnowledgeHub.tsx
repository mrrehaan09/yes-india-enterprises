import React, { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { BlogFilters } from '../blog/BlogFilters';
import { BlogCard } from '../blog/BlogCard';
import { BlogArticle } from '../blog/BlogArticle';
import { blogPosts } from '../../data/blogPosts';
import type { BlogPost, BlogCategory } from '../../types';
import { RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

export const KnowledgeHub: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post);
    const element = document.getElementById('knowledge-center');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const handleBackClick = () => {
    setSelectedPost(null);
    const element = document.getElementById('knowledge-center');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesCategory;

    const matchesTitle = post.title.toLowerCase().includes(query);
    const matchesExcerpt = post.excerpt.toLowerCase().includes(query);
    const matchesContent = post.content.some((paragraph) => paragraph.toLowerCase().includes(query));
    const matchesSubheadings = post.subheadings?.some(
      (sub) => sub.title.toLowerCase().includes(query) || sub.paragraphs.some((p) => p.toLowerCase().includes(query))
    );

    return matchesCategory && (matchesTitle || matchesExcerpt || matchesContent || matchesSubheadings);
  });

  return (
    <section id="knowledge-center" className="w-full py-12 lg:py-16 xl:py-20 px-4 sm:px-6 lg:px-8 xl:px-10 relative overflow-hidden bg-brand-bg transition-colors duration-300">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-amber-500/5 blur-[160px] pointer-events-none" />

      {/* Expanded Container Width to 1440px */}
      <div className="max-w-[1440px] mx-auto">
        <AnimatePresence mode="wait">
          {selectedPost ? (
            <motion.div
              key="article"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <BlogArticle post={selectedPost} onBackClick={handleBackClick} />
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <SectionHeading
                eyebrow="Knowledge Center"
                title="Industrial Power Knowledge Center"
                highlightWords={['Knowledge', 'Center']}
                subtitle="Practical guidance, diagnostics logs, and buying tips for facility managers, factory operators, and businesses."
              />

              <BlogFilters
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />

              {filteredPosts.length > 0 ? (
                <motion.div 
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-8"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredPosts.map((post, idx) => (
                      <motion.div
                        key={post.id}
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.3 }}
                      >
                        <BlogCard
                          post={post}
                          index={idx}
                          onReadClick={handlePostClick}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 px-4 bg-brand-card border border-brand-border rounded-2xl text-center">
                  <p className="text-sm sm:text-base text-brand-muted font-sans leading-relaxed mb-6">
                    No articles found for your search matching "{searchQuery}".
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="gap-2"
                  >
                    <RefreshCw className="w-4 h-4" /> Reset Search Filters
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
export default KnowledgeHub;
