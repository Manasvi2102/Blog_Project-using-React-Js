import React, { useState } from 'react';
import api from '../api/axios';

const BlogForm = ({ onBlogAdded }) => {
    const [formData, setFormData] = useState({
        category: 'Technology',
        title: '',
        blogger: '',
        image: '',
        description: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const response = await api.post('/blogs', formData);
            alert('Blog Published successfully!');
            onBlogAdded(response.data);
            setFormData({
                category: 'Technology',
                title: '',
                blogger: '',
                image: '',
                description: ''
            });
        } catch (err) {
            alert('Failed to publish. Make sure backend server is running.');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="form-card">
            <h2 className="form-title">Add New Blog</h2>
            <form onSubmit={handleSubmit} className="grid-form">
                <div className="form-group">
                    <label>Category</label>
                    <select name="category" value={formData.category} onChange={handleChange}>
                        {['Entertainment', 'Technology', 'Sports', 'Business', 'Health', 'Science'].map(c => (
                            <option key={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Blogger Name</label>
                    <input name="blogger" value={formData.blogger} onChange={handleChange} placeholder="Your Name" required />
                </div>

                <div className="form-group full-width">
                    <label>Title</label>
                    <input name="title" value={formData.title} onChange={handleChange} placeholder="Blog Title" required />
                </div>

                <div className="form-group full-width">
                    <label>Image URL</label>
                    <input name="image" value={formData.image} onChange={handleChange} placeholder="https://unsplash.com/..." required />
                </div>

                <div className="form-group full-width">
                    <label>Description</label>
                    <textarea name="description" rows="4" value={formData.description} onChange={handleChange} placeholder="Write your blog content here..." required />
                </div>

                <div className="full-width">
                    <button type="submit" className="btn-submit">Publish Blog</button>
                </div>
            </form>
        </div>
    );
};


export default BlogForm;
