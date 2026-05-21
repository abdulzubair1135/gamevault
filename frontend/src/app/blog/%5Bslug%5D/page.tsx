'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, Eye, ArrowLeft, Heart } from 'lucide-react';
import Link from 'next/link';

interface Blog {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  bannerImage: string;
  authorName: string;
  views: number;
  createdAt: string;
}

export default function BlogDetails({ params }: { params: { slug: string } }) {
  const [blog, setBlog] = useState<Blog | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    fetch(`${API_URL}/api/blogs/${params.slug}`)
      .then(res => res.json())
      .then(data => {
        setBlog(data);
        setIsLoading(false);
      })
      .catch(() => {
        import('@/lib/mockData').then(m => {
          const matched = m.mockBlogs.find(b => b.slug === params.slug);
          if (matched) setBlog(matched as any);
          setIsLoading(false);
        }).catch(() => setIsLoading(false));
      });
  }, [params.slug]);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest animate-pulse">Decrypting news database...</div>;
  }

  if (!blog) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-black text-white uppercase">Article Not Found</h2>
        <p className="text-gray-400 text-xs">The requested gaming review has been retired.</p>
        <Link href="/blog" className="px-5 py-2 rounded-xl bg-neon-gradient text-black font-extrabold text-xs uppercase">Return Newsfeed</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      
      {/* Return button */}
      <Link href="/blog" className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white transition-colors w-max uppercase">
        <ArrowLeft className="w-4 h-4" /> Back to Newsfeed
      </Link>

      {/* Article cinematic banner */}
      <section className="relative w-full h-[300px] rounded-3xl overflow-hidden border border-white/5 bg-gaming-dark">
        <img src={blog.bannerImage} alt={blog.title} className="w-full h-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-gaming-void to-transparent"></div>
        
        <div className="absolute bottom-8 left-8 right-8 z-10 space-y-2">
          <div className="flex items-center gap-4 text-[10px] text-gray-400 font-bold font-mono">
            <span>📅 {new Date(blog.createdAt).toLocaleDateString()}</span>
            <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {blog.views} Reads</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black uppercase text-white tracking-tight leading-tight">{blog.title}</h1>
        </div>
      </section>

      {/* Summary highlight */}
      <blockquote className="border-l-4 border-gaming-cyan bg-white/5 p-6 rounded-r-xl text-xs text-gray-300 italic leading-relaxed">
        "{blog.summary}"
      </blockquote>

      {/* Main Core Content body */}
      <article className="glass-card p-8 rounded-2xl border border-white/5 space-y-6 text-sm text-gray-300 leading-relaxed font-medium">
        
        {blog.content.split('\n\n').map((para, pidx) => (
          <p key={pidx}>{para}</p>
        ))}

        <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs">
          <span className="text-[10px] text-gaming-cyan font-black uppercase">✍ COMPOSER: {blog.authorName}</span>
          <span className="text-gray-500 font-bold uppercase tracking-widest font-mono">GameVault Editorial</span>
        </div>

      </article>

    </div>
  );
}
