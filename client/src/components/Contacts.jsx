import { useState, useEffect } from "react";

export default function Contacts({ user, setActiveFriend }) {
  const [contacts, setContacts] = useState([]);
  const [newContact, setNewContact] = useState("");

  useEffect(() => {
    // Load contacts from backend (dummy for now)
    setContacts([
      { _id: "1", username: "Alice" },
      { _id: "2", username: "Bob" },
    ]);
  }, []);

  const addContact = () => {
    if (!newContact.trim()) return;
    const contact = { _id: Date.now().toString(), username: newContact };
    setContacts([...contacts, contact]);
    setNewContact("");
  };

  return (
    <div className="contacts">
      <h3>Contacts</h3>
      <ul>
        {contacts.map(contact => (
          <li key={contact._id} onClick={() => setActiveFriend(contact)}>
            {contact.username}
          </li>
        ))}
      </ul>
      <input
        type="text"
        placeholder="Add new contact"
        value={newContact}
        onChange={e => setNewContact(e.target.value)}
      />
      <button onClick={addContact}>Add</button>
    </div>
  );
}
