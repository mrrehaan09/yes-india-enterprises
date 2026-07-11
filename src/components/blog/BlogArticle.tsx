import React from 'react';
import { ArrowLeft, Calendar, BookOpen, Quote, Phone } from 'lucide-react';
import type { BlogPost } from '../../types';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { businessConfig } from '../../config/business';

interface BlogArticleProps {
  post: BlogPost;
  onBackClick: () => void;
}

export const BlogArticle: React.FC<BlogArticleProps> = ({ post, onBackClick }) => {
  const { phone, phoneHref } = businessConfig;

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-4xl mx-auto bg-brand-card border border-brand-border rounded-2xl p-6 sm:p-8 md:p-12 relative shadow-2xl transition-colors duration-300"
    >
      {/* Decorative technical coordinate details */}
      <div className="absolute top-4 right-4 text-[9px] font-mono text-brand-muted/50 uppercase tracking-widest pointer-events-none">
        REF-SYS-MAN // {post.slug.toUpperCase()}
      </div>

      {/* Back Button */}
      <button
        onClick={onBackClick}
        className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-brand-muted hover:text-amber-500 transition-colors mb-8 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 rounded group"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        <span>Back to Knowledge Center</span>
      </button>

      {/* Article Header */}
      <div className="border-b border-brand-border pb-6 mb-8">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <span className="text-[10px] font-heading font-black uppercase tracking-widest text-amber-500 bg-amber-500/5 px-2.5 py-1 rounded border border-amber-500/20">
            {post.category}
          </span>
          <div className="flex items-center gap-1.5 text-xs font-mono text-brand-muted">
            <Calendar className="w-3.5 h-3.5 text-amber-500" />
            <span>{post.publishedAt}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-brand-muted">
            <BookOpen className="w-3.5 h-3.5 text-amber-500" />
            <span>{post.readTime}</span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-black uppercase text-brand-text tracking-tight leading-tight">
          {post.title}
        </h1>
      </div>

      {/* Article Content Body */}
      <div className="space-y-6 text-sm sm:text-base text-brand-text/90 font-sans leading-relaxed">
        {post.content.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}

        {/* Subheadings and additional content blocks */}
        {post.subheadings && post.subheadings.map((sub, idx) => (
          <div key={idx} className="pt-4 space-y-3">
            <h3 className="text-base sm:text-lg font-heading font-black text-brand-text uppercase tracking-wide">
              {sub.title}
            </h3>
            {sub.paragraphs.map((para, pIdx) => (
              <p key={pIdx}>{para}</p>
            ))}
          </div>
        ))}

        {/* Technical Highlight Quote Block */}
        {post.quote && (
          <div className="my-8 bg-brand-bg border-l-4 border-amber-500 p-6 rounded-r-xl flex items-start gap-4">
            <Quote className="w-8 h-8 text-amber-500 shrink-0 opacity-40 mt-1" />
            <div>
              <h4 className="text-[10px] font-mono tracking-widest text-amber-500 uppercase font-bold mb-1">
                Engineering Insight
              </h4>
              <p className="text-sm font-heading font-medium text-brand-text italic leading-relaxed">
                "{post.quote}"
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA Block */}
      <div className="mt-12 pt-8 border-t border-brand-border flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-left">
          <h4 className="text-base font-heading font-black text-brand-text uppercase tracking-wider leading-tight">
            Need Professional Generator Support?
          </h4>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            Connect with YES INDIA ENTERPRISES for site auditing, servicing, or fleet renting.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
          <Button variant="primary" onClick={scrollToContact} className="w-full sm:w-auto">
            Request Consultation
          </Button>
          <a href={phoneHref} className="w-full sm:w-auto">
            <Button variant="secondary" fullWidth className="gap-2 font-mono">
              <Phone className="w-4 h-4 text-amber-500 fill-current" /> Call {phone}
            </Button>
          </a>
        </div>
      </div>

    </motion.article>
  );
};
export default BlogArticle;
