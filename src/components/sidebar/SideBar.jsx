import React from 'react'
import InfoTile from '../info-tile/InfoTile';
import myAvatar from '../../assets/my-avatar.png'; 

const SideBar = () => {
  const sidebarItems = [
    { icon: 'mail-outline', title: 'Email', description: 'richard@example.com' },
    { icon: 'phone-portrait-outline', title: 'Phone', description: '+1 (213) 352-2795' },
    { icon: 'calendar-outline', title: 'Birthday', description: '26 March 2005' },
    { icon: 'location-outline', title: 'Address', description: 'ABS-123 Pakistan' },
  ];

  return (
    <aside className="sidebar" data-sidebar>
      <div className="sidebar-info">
        <figure className="avatar-box">
          <img src={myAvatar} alt="Richard hanrick" width="80" /> 
        </figure>

        <div className="info-content">
          <h1 className="name" title="Richard hanrick">Richard hanrick</h1>
          <p className="title">Web developer</p>
        </div>

        <button className="info_more-btn" data-sidebar-btn>
          <span>Show Contacts</span>
          <ion-icon name="chevron-down"></ion-icon>
        </button>
      </div>

      <div className="sidebar-info_more">
        <div className="separator"></div>
        <ul className="contacts-list">
          {sidebarItems.map((item, index) => (
            <InfoTile data={item} key={index} />
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default SideBar;
