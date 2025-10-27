import React from 'react'
import ServicesCards from '../../components/servicescards/ServicesCards';
import Clients from '../../components/clients/Clients';
import TestimonialsCards from '../../components/testimonialscards/TestimonialsCards';
import { servicesData } from '../../constants/cardsData';
import { testimonialData } from '../../constants/testimonialData';
import { clientData } from '../../constants/clientsdata';

const About = () => {
  return (
    <div>
      <article className="about active" data-page="about">

        <header>
          <h2 className="h2 article-title">About me</h2>
        </header>

        <section className="about-text">
          <p>
            I'm Creative Director and UI/UX Designer from Sydney, Australia, working in web development and print media.
            I enjoy turning complex problems into simple, beautiful and intuitive designs.
          </p>

          <p>
            My job is to build your website so that it is functional and user-friendly but at the same time attractive.
            Moreover, I add personal touch to your product and make sure that it is eye-catching and easy to use. My aim
            is to bring across your message and identity in the most creative way. I created web design for many famous
            brand companies.
          </p>
        </section>

        {/* Services Section */}
        <section className="service">
          <h3 className="h3 service-title">What I'm doing</h3>
          <ul className="service-list">
            {servicesData.map((item, index) => (
              <ServicesCards data={item} key={index} />
            ))}
          </ul>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials">
          <h3 className="h3 testimonials-title">Testimonials</h3>
          <ul className="testimonials-list has-scrollbar">
            {testimonialData.map((item, index) => (
              <TestimonialsCards data={item} key={index} />
            ))}
          </ul>
        </section>

        {/* Modal */}
        <div className="modal-container" data-modal-container>
          <div className="overlay" data-overlay></div>
          <section className="testimonials-modal">
            <button className="modal-close-btn" data-modal-close-btn>
              <ion-icon name="close-outline"></ion-icon>
            </button>

            <div className="modal-img-wrapper">
              <figure className="modal-avatar-box">
                <img src="./assets/images/avatar-1.png" alt="Daniel lewis" width="80" data-modal-img />
              </figure>
              <img src="./assets/images/icon-quote.svg" alt="quote icon" />
            </div>

            <div className="modal-content">
              <h4 className="h3 modal-title" data-modal-title>Daniel Lewis</h4>
              <time dateTime="2021-06-14">14 June, 2021</time>
              <div data-modal-text>
                <p>
                  Richard was hired to create a corporate identity. We were very pleased with the work done. She has a
                  lot of experience and is very concerned about the needs of the client. Lorem ipsum dolor sit amet,
                  consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Clients Section */}
        <section className="clients">
          <h3 className="h3 clients-title">Clients</h3>
          <ul className="clients-list has-scrollbar">
            {clientData.map((item, index) => (
              <Clients key={index} data={item} />
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
};

export default About;
