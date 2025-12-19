import React, {useState, useEffect} from 'react';
import { BrowserRouter as Router, Switch, Routes, Route } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import api from "../api/contacts";
import './App.css';
import 'semantic-ui-css/semantic.min.css';
import Header from './Header'
import AddContact from './AddContact';
import ContactList from './ContactList'
import ContactDetail from './ContactDetail';
import EditContact from './EditContact';;

function App() {
  const LOCAL_STORAGE_KEY = "contacts";
  const [contacts,setContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);

// Retrieve Contacts
  const retriveContacts = async () => {
    const response = await axios.get("http://localhost:3002/contacts");
    return response.data;
  }

  const addContactHandler = async (contact) =>{
    console.log(contact);
    const response = await axios.post("http://localhost:3002/contacts", contact);
    setContacts([...contacts, response.data]);
  }

  const updateContactHandler = async (contact) => {
    const response = await axios.put(`http://localhost:3002/contacts/${contact.id}`, contact);
    const {id, name, email} = response.data;
    setContacts(contacts.map((contact)=>{
      return contact.id === id ? {...response.data} : contact;
    }))
  }

  const removeContactHandler = async (id) => {
    try {
      await axios.delete(`http://localhost:3002/contacts/${id}`);
      console.log("Deleted contact with id:", id);
    } catch (error) {
      console.error("Error deleting contact:", error);
      return;
    }
    const newContactList = contacts.filter((contact)=> {
    return contact.id !== id;
  })
  setContacts(newContactList);
  }

  const searchHandler = (searchTerm) => {
    setSearchTerm(searchTerm);
    const lowerTerm = searchTerm.toLowerCase().trim();
    if (searchTerm.trim() !== "") {
      const newContactList = contacts.filter((contact) => {
        return Object.values(contact)
          .join(" ")
          .toLowerCase()
          .includes(lowerTerm);
      });
      setSearchResults(newContactList);
    } else {
      setSearchResults(contacts);
    }
  };

  useEffect(() => {
    // const retriveContacts = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
    // if(retriveContacts  && retriveContacts.length > 0) {
    //   setContacts(retriveContacts);
    const getAllContacts = async () => {
      const allContacts = await retriveContacts();
      if(allContacts) setContacts(allContacts);
    }
    getAllContacts();
  }, [])

  useEffect(() => {
    // if (contacts.length > 0) {
    // localStorage.setItem(LOCAL_STORAGE_KEY,JSON.stringify(contacts)); }
  }, [contacts])

  return (
  <div className="ui container">
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<ContactList contacts={searchTerm.length<1 ? contacts : searchResults} getContactId={removeContactHandler} term={searchTerm} searchKeyword={searchHandler} />} />
        <Route path="/add" element={<AddContact addContactHandler={addContactHandler} />} />
                <Route path="/edit" element={<EditContact updateContactHandler={updateContactHandler} />} />

        <Route path="/contact" element={<ContactDetail />} />
        <Route path="/edit" element={<EditContact />} />
      </Routes>
    </Router>
  </div>
);
}

export default App;