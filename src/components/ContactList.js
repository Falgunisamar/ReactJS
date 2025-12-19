import React, {useRef} from "react";
import {Link} from "react-router-dom";
import ContactCard from "./ContactCard";

const ContactList = (props) => {
  console.log(props);
  const inputEl = useRef("");

  const deleteContactHandler = (id) => {
    props.getContactId(id);   
  };

  const renderContactList = props.contacts.map((contact) => {
    return (
      <ContactCard
        contact={contact}
        clickHandler={deleteContactHandler}
        key={contact.id}
      />
    );
  });
  const getSearchTerm = () => {
    if (inputEl.current) {
      props.searchKeyword(inputEl.current.value);
    }
  };

  return (
    <div className="main" style={{ paddingTop: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{margin: "0"}}>Contact List</h2>
        <Link to="/add">
          <button className="ui button blue" style={{marginLeft: "100px"}}>Add Contact</button>
        </Link>
      </div>
      <div className="ui search" style={{ marginTop: "10px",width: "100%" }}>
    <div className="ui icon input" style={{ width: "100%" }}>
      <input
      ref={inputEl}
        className="prompt"
        type="text"
        placeholder="Search contacts..."
        style={{ width: "100%" }}
        value={props.term}
        onChange={getSearchTerm}
      />
      <i className="search icon"></i>
    </div>
  </div>
      <div className="ui divided list">{renderContactList}</div>
    </div>
  );
};

export default ContactList;