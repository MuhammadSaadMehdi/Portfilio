import React from 'react'

const BlogComponent = ({ data }) => {
  return (
    <li className="blog-post-item">
      <a href="#">
        <figure className="blog-banner-box">
          <img
            src={data.image}
            alt={data.title}
            loading="lazy"
          />
        </figure>

        <div className="blog-content">
          <div className="blog-meta">
            <p className="blog-category">{data.category}</p>
            <span className="dot"></span>
            <time dateTime={data.date}>{data.date}</time>
          </div>

          <h3 className="h3 blog-item-title">{data.title}</h3>
          <p className="blog-text">{data.description}</p>
        </div>
      </a>
    </li>
  )
}

export default BlogComponent
