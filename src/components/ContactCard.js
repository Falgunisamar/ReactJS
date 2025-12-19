import React from "react";
import { useNavigate } from "react-router-dom";
import user from "../images/user.png";

const ContactCard = (props) => {
  const { id, name, email } = props.contact;
  const navigate = useNavigate();

  const handleItemClick = () => {
    navigate("/contact", { state: { contact: props.contact } });
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    navigate("/edit", { state: { contact: props.contact } });
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    props.clickHandler(id);
  };

  return (
    <div className="item" onClick={handleItemClick} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
        <img className="ui avatar image" src={user} alt="user" />
      <div className="content" style={{ flex: 1 }}>
        <div className="header" style={{ fontWeight: 'bold' }}>{name}</div>
        <div style={{ color: 'blue' }}>{email}</div>
      </div>
      <i
        className="edit alternate outline icon"
        style={{ color: "blue", marginTop: "7px", marginRight: "10px" }}
        onClick={handleEditClick}
      ></i>
      <i
        className="trash alternate outline icon"
        style={{ color: "red", marginTop: "7px" }}
        onClick={handleDeleteClick}
      ></i>
      
    </div>
  );
};

export default ContactCard;