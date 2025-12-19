import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const EditContact = (props) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = location.state.contact;

    useEffect(() => {
        if (location.state && location.state.contact) {
            setName(location.state.contact.name);
            setEmail(location.state.contact.email);
        }
    }, [location.state]);

    class EditContact extends React.Component {
        constructor(props) {
            super(props);
            const {id, name, email} = props.location.state.contact;
            this.state = {
                id,
                name,
                email
            };
        }
    }

    const update = async (e) => {
        e.preventDefault();
        if (name === "" || email === "") {
            alert("ALL the fields are mandatory!");
            return;
        }
        await axios.put(`http://localhost:3002/contacts/${id}`, { name, email });
        navigate("/");
    };

    return (
        <div className="ui main" style={{ paddingTop: '60px' }}>
            <h2>Edit Contact</h2>
            <form className="ui form" onSubmit={update}>
                <div className="field">
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="field">
                    <label>Email</label>
                    <input
                        type="text"
                        name="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <button className="ui button blue">Update</button>
            </form>
        </div>
    );
};

export default EditContact;