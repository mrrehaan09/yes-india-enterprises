import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, ArrowRight } from 'lucide-react';
import type { BlogPost } from '../../types';

interface BlogCardProps {
  post: BlogPost;
  index: number;
  onReadClick: (post: BlogPost) => void;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, index, onReadClick }) => {
  return (
    <motion.article
      tabIndex={0}
      onClick={() => onReadClick(post)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onReadClick(post);
        }
      }}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4, borderColor: 'rgba(245, 158, 11, 0.3)' }}
      className="bg-brand-card border border-brand-border rounded-xl p-5 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group shadow-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500"
    >
      <div>
        {/* Card Header: Category Badge and Date */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-heading font-black uppercase tracking-widest text-amber-500 bg-amber-500/5 px-2.5 py-1 rounded border border-amber-500/20">
            {post.category}
          </span>
          <div className="flex items-center gap-1 text-[10px] font-mono text-brand-muted">
            <Calendar className="w-3 h-3 text-amber-500" />
            <span>{post.publishedAt}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-heading font-black text-brand-text uppercase tracking-wide mb-3 leading-snug transition-colors">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-xs sm:text-sm text-brand-muted font-sans leading-relaxed mb-6">
          {post.excerpt}
        </p>
      </div>

      {/* Card Footer: Read Time and Action */}
      <div className="flex items-center justify-between pt-4 border-t border-brand-border/40 mt-auto">
        <div className="flex items-center gap-1.5 text-xs text-brand-muted">
          <BookOpen className="w-3.5 h-3.5 text-amber-500" />
          <span>{post.readTime}</span>
        </div>
        <button
          onClick={() => onReadClick(post)}
          className="flex items-center gap-1 text-xs font-heading font-bold uppercase tracking-wider text-amber-500 hover:text-amber-400 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 rounded"
        >
          <span>Read Manual</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>

    </motion.article>
  );
};
export default BlogCard;
