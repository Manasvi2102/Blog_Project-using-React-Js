import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const BlogDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [blog, setBlog] = useState(null);

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const response = await api.get(`/blogs/${id}`);
                setBlog(response.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchBlog();
    }, [id]);

    if (!blog) return <div className="container">Loading...</div>;

    return (
        <div className="container">
            <button onClick={() => navigate(-1)} className="back-btn">← Back</button>
            <div className='detail-blog'>
                <h1 className="badge">{blog.category}</h1>
                <h1 className="detail-title">{blog.title}</h1>
                <p className="detail-author">By {blog.blogger}</p>
                <img src={blog.image} alt={blog.title} className="detail-img" />
                <div className="detail-content">
                    <p>{blog.description}</p>
                </div>
            </div>
        </div>
    );
};


export default BlogDetails;
