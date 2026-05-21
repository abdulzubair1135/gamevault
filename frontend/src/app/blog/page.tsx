'use client';

import React, { useState, useEffect } from 'react';
import { Newspaper, Eye, ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';

interface Blog {
  id: string;
  title: string;
  slug: string;
  summary: string;
  bannerImage: string;
  authorName: string;
  views: number;
  createdAt: string;
}

export default function BlogList() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    fetch(`${API_URL}/api/blogs`)
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
        setIsLoading(false);
      })
      .catch(() => {
        import('@/lib/mockData').then(m => {
          setBlogs(m.mockBlogs as any);
          setIsLoading(false);
        }).catch(() => setIsLoading(false));
      });
  }, []);

  return (
    <div className="space-y-10">
      
      {/* Header */}
      <section className="text-center py-6 space-y-3">
        <h1 className="text-3xl md:text-5xl font-black uppercase text-white tracking-widest flex items-center justify-center gap-2">
          <Newspaper className="w-8 h-8 text-gaming-cyan" /> Game News & Guides
        </h1>
        <p className="text-xs text-gray-400 font-semibold max-w-md mx-auto">
          Read reviews, tutorials, trending rumors, and verified game development schedules.
        </p>
      </section>

      {isLoading ? (
        <div className="space-y-6 max-w-4xl mx-auto">
          {[1, 2].map(i => (
            <div key={i} className="h-64 rounded-2xl bg-white/5 border border-white/10 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-8">
          {blogs.map((blog) => (
            <div key={blog.id} className="glass-card rounded-2xl overflow-hidden border border-white/5 hover:border-gaming-cyan/20 group hover:shadow-rgb-glow transition-all duration-300 grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Banner Image Frame */}
              <div className="md:col-span-1 relative h-48 md:h-full overflow-hidden bg-gaming-dark">
                <img 
                  src={blog.bannerImage} 
                  alt={blog.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>

              {/* Contents details */}
              <div className="md:col-span-2 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-gray-500 font-bold uppercase font-mono">
                    <span>📅 {new Date(blog.createdAt).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {blog.views} Reads</span>
                  </div>
                  
                  <h3 className="text-lg font-black uppercase text-white group-hover:text-gaming-cyan transition-colors line-clamp-2 leading-tight">
                    {blog.title}
                  </h3>
                  
                  <p className="text-xs text-gray-400 leading-relaxed font-medium line-clamp-3">
                    {blog.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs">
                  <span className="text-[10px] text-gaming-cyan font-black uppercase">✍ By {blog.authorName}</span>
                  <Link href={`/blog/${blog.slug}`} className="flex items-center gap-1 font-black text-white hover:text-gaming-cyan transition-colors">
                    READ ARTICLE <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
