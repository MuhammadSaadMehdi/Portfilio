import React from 'react';

const ServicesCards = ({ data }) => {
    return (
        <li className="service-item">

            <div className="service-icon-box">
                <img src={data?.icon} alt={data?.title} width="40" />
            </div>

            <div className="service-content-box">
                <h4 className="h4 service-item-title">{data?.title}</h4>

                <p className="service-item-text">
                    {data?.text}
                </p>
            </div>

        </li>
    );
};

export default ServicesCards;
