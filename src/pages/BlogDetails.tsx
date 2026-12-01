import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, User, Tag, ArrowRight, Leaf } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import Newsletter from '../components/Newsletter';

export default function BlogDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.id === Number(id));
  const related = blogPosts.filter((p) => p.id !== Number(id)).slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center gap-5">
        <Leaf size={48} className="text-sage" />
        <h2 className="font-heading text-2xl font-bold text-forest">Article Not Found</h2>
        <Link to="/blog" className="bg-gold text-forest font-semibold px-6 py-2.5 rounded-full font-body">
          Back to Blog
        </Link>
      </div>
    );
  }

  // Parse simple markdown-ish content
  const renderContent = (content: string) => {
    return content
      .trim()
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('## ')) {
          return (
            <h2 key={i} className="font-heading text-2xl font-bold text-forest mt-8 mb-4">
              {line.replace('## ', '')}
            </h2>
          );
        }
        if (line.startsWith('**') && line.endsWith('**')) {
          return (
            <p key={i} className="font-body font-semibold text-forest text-base mb-2">
              {line.replace(/\*\*/g, '')}
            </p>
          );
        }
        if (line.trim() === '') return null;
        return (
          <p key={i} className="font-body text-natural/80 text-base leading-relaxed mb-4">
            {line}
          </p>
        );
      });
  };

  return (
    <div className="min-h-screen pt-16 md:pt-20 bg-cream/30">
      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5">
        <div className="flex items-center gap-2 text-sm font-body text-natural/60">
          <Link to="/" className="hover:text-forest transition-colors">Home</Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-forest transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-forest font-medium line-clamp-1">{post.title}</span>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-natural/60 hover:text-forest text-sm font-body mb-8 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Blog
        </button>

        {/* Article hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block bg-sage/20 text-natural text-xs font-body font-medium px-3 py-1 rounded-full mb-5">
            {post.category}
          </span>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-forest mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mb-8 text-sm font-body text-natural/60">
            <div className="flex items-center gap-1.5">
              <User size={15} />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar size={15} />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={15} />
              <span>{post.readTime}</span>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden aspect-video mb-10 shadow-product">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          {/* Article body */}
          <div className="prose max-w-none">
            {renderContent(post.content)}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 mt-10 pt-6 border-t border-beige">
            <Tag size={15} className="text-natural/50" />
            {post.tags.map((tag) => (
              <span key={tag} className="bg-sage/15 text-natural text-xs font-body px-3 py-1.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </article>

      {/* Related articles */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-forest mb-8">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((relPost, i) => (
              <motion.div
                key={relPost.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link to={`/blog/${relPost.id}`} className="group block bg-cream rounded-2xl overflow-hidden shadow-glass hover:shadow-luxury transition-all duration-400">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={relPost.image}
                      alt={relPost.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-body text-sage font-medium">{relPost.category}</span>
                    <h3 className="font-heading font-semibold text-forest text-base mt-1 mb-2 leading-snug line-clamp-2 group-hover:text-natural transition-colors">
                      {relPost.title}
                    </h3>
                    <div className="flex items-center gap-1 text-natural/70 font-body text-sm">
                      Read More <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
