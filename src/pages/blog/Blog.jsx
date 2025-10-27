import React from 'react'
import BlogComponent from '../../components/blog/BlogComponent'
import blogData from '../../constants/blogData'


const Blog = () => {
  return (
    <div>
      <article className="blog active" data-page="blog">
        <header>
          <h2 className="h2 article-title">Blog</h2>
        </header>

        <section className="blog-posts">
          <ul className="blog-posts-list">
            {blogData.map((item, index) => (
              <BlogComponent key={index} data={item} />
            ))}
          </ul>
        </section>
      </article>
    </div>
  )
}

export default Blog
