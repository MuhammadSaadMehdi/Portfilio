import React from 'react'

const InfoTile = ({ data }) => {
  return (
    <li className="contact-item">
      <div className="icon-box">
        <ion-icon name={data.icon}></ion-icon>
      </div>
      <div className="contact-info">
        <p className="contact-title">{data.title}</p>
        <a href="#" className="contact-link">{data.description}</a>
      </div>
    </li>
  )
}

export default InfoTile
