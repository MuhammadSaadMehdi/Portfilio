

const Clients = ({ data }) => {
  return (
    <li className="clients-item">
      <a href="#">
        <img src={data.icon} alt="client logo" />
      </a>
    </li>
  );
};

export default Clients;
