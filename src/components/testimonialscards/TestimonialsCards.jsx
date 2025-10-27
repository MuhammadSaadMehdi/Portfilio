import React from 'react'

const TestimonialsCards = ({data}) => {
  return (
    <div>
       <li className="testimonials-item">
              <div className="content-card" data-testimonials-item>

                <figure className="testimonials-avatar-box">
                  <img src= {data.icon} alt={data.title}width="60" data-testimonials-avatar />
                </figure>

                <h4 className="h4 testimonials-item-title" data-testimonials-title>{data.title}</h4>

                <div className="testimonials-text" data-testimonials-text>
                  <p>
                    {data.text}
                  </p>
                </div>

              </div>
            </li>
    </div>
  )
}

export default TestimonialsCards
