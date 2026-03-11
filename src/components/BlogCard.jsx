import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
    return (
        <div className="card">
            <img src={blog.image} alt={blog.title} className="card-img" />
            <span className="badge">{blog.category}</span>
            <h3 className="card-title">{blog.title}</h3>
            <p className="card-desc">{blog.description}</p>
            <div className="card-meta">
                <span>By {blog.blogger}</span>
                <Link to={`/blog/${blog.id}`} className="read-link"> <br />Read More</Link>
            </div>
        </div>
    );
};


export default BlogCard;
