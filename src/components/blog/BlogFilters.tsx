import React from 'react';
import { Search, X } from 'lucide-react';
import type { BlogCategory } from '../../types';

interface BlogFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: BlogCategory;
  setSelectedCategory: (category: BlogCategory) => void;
}

export const BlogFilters: React.FC<BlogFiltersProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory
}) => {
  const categories: BlogCategory[] = ['All', 'Maintenance', 'Buying Guides', 'Rental Tips'];

  return (
    <div className="w-full flex flex-col md:flex-row gap-4 justify-between items-center mb-8 border-b border-brand-border pb-6">
      
      {/* Search Input Box */}
      <div className="relative w-full md:max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-brand-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search maintenance, kVA, rental..."
          className="w-full bg-brand-card border border-brand-border focus:border-amber-500 rounded-lg text-sm text-brand-text py-2.5 pl-11 pr-10 focus:outline-none transition-colors duration-200 placeholder-zinc-500"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-brand-muted hover:text-brand-text focus:outline-none"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Category Tab Buttons */}
      <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto scrollbar-none py-1">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-heading font-black uppercase tracking-wider rounded-lg border transition-all duration-200 whitespace-nowrap cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                isActive
                  ? 'bg-amber-500 border-amber-500 text-zinc-950 shadow-md shadow-amber-500/10'
                  : 'bg-brand-card border-brand-border text-brand-muted hover:border-amber-500/30 hover:text-brand-text'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

    </div>
  );
};
export default BlogFilters;
