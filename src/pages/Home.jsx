import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import BlogForm from '../components/BlogForm';
import BlogCard from '../components/BlogCard';

const Home = () => {
    const [blogs, setBlogs] = useState([]);
    const [category, setCategory] = useState('All');

    const fetchBlogs = async () => {
        try {
            const res = await api.get('/blogs');
            setBlogs(res.data.reverse());
        } catch (err) {
            console.error("Error fetching blogs:", err);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const filteredBlogs = category === 'All'
        ? blogs
        : blogs.filter(b => b.category === category);

    const categories = ['All', 'Entertainment', 'Technology', 'Sports', 'Business', 'Health', 'Science'];

    return (
        <div className="container">
           

            <BlogForm onBlogAdded={(newBlog) => setBlogs([newBlog, ...blogs])} />

            <div className="filter-section">
                <div className="filter-container">
                    {categories.map(c => (
                        <button
                            key={c}
                            className={`filter-chip ${category === c ? 'active' : ''}`}
                            onClick={() => setCategory(c)}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            <div className="blog-grid">
                {filteredBlogs.length > 0 ? (
                    filteredBlogs.map(blog => (
                        <BlogCard key={blog.id} blog={blog} />
                    ))
                ) : (
                    <p className="no-blogs">No blogs found. Be the first to post!</p>
                )}
            </div>
        </div>
    );
};

export default Home;
