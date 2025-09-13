import React from 'react';
import Header from './components/Header';
import BlogPostCard from './components/BlogPostCard';
import Footer from './components/Footer';
import type { Post } from './types';

// Data for our blog posts, using the user-provided links
const posts: Post[] = [
  {
    id: 1,
    title: 'The Future of Web Development in 2025',
    excerpt: 'Exploring the latest trends, frameworks, and technologies shaping the future of the web. From AI integration to the rise of serverless...',
    imageUrl: 'https://picsum.photos/seed/post1/1200/800',
    postUrl: 'https://otieu.com/4/9834483',
    category: 'Technology',
    author: 'Alex Johnson',
    authorAvatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    date: 'Oct 2, 2023',
  },
  {
    id: 2,
    title: 'A Deep Dive into Modern UI/UX Design Principles',
    excerpt: 'Good design is more than just aesthetics. We break down the core principles of modern UI/UX that create intuitive and delightful user experiences.',
    imageUrl: 'https://picsum.photos/seed/post2/1200/800',
    postUrl: 'https://otieu.com/4/9868403',
    category: 'Design',
    author: 'Samantha Carter',
    authorAvatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d',
    date: 'Sep 28, 2023',
  },
  {
    id: 3,
    title: 'Mastering State Management in Large-Scale React Apps',
    excerpt: 'From Context API to Redux Toolkit and Zustand, we compare and contrast the most popular state management solutions for complex applications.',
    imageUrl: 'https://picsum.photos/seed/post3/1200/800',
    postUrl: 'https://otieu.com/4/9834483',
    category: 'React',
    author: 'Daniel Jackson',
    authorAvatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d',
    date: 'Sep 15, 2023',
  },
];


const App: React.FC = () => {
  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            The Tech Horizon
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Your daily dose of insights and articles from the bleeding edge of technology and design.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
