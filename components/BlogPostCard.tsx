import React from 'react';
import type { Post } from '../types';

interface BlogPostCardProps {
  post: Post;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ post }) => {
  return (
    <a 
      href={post.postUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden shadow-lg hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="overflow-hidden">
        <img 
          src={post.imageUrl}
          alt={post.title} 
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="inline-block bg-purple-500/20 text-purple-300 text-xs font-semibold px-2.5 py-1 rounded-full">
            {post.category}
          </span>
          <span className="text-xs text-gray-400">{post.date}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-100 mb-2 group-hover:text-purple-400 transition-colors duration-300">
          {post.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          {post.excerpt}
        </p>
        <div className="flex items-center mt-auto">
          <img 
            src={post.authorAvatar} 
            alt={post.author} 
            className="w-10 h-10 rounded-full object-cover mr-3 border-2 border-gray-600"
          />
          <div>
            <p className="text-sm font-semibold text-gray-200">{post.author}</p>
            <p className="text-xs text-gray-500">Blog Author</p>
          </div>
          <div className="ml-auto text-purple-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <span className="text-sm font-semibold">Read More</span>
             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </a>
  );
};

export default BlogPostCard;
