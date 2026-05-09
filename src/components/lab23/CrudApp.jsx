import { Button, TextField } from "@mui/material";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser, deleteUser, updateUser } from "./userSlice";

function CrudApp() {
  const users = useSelector((state) => state.users);
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editID, setEditID] = useState(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editID) {
      dispatch(updateUser({ id: editID, name, email }));
      setEditID(null);
    } else {
      dispatch(addUser({ id: Date.now(), name, email }));
    }
    setName("");
    setEmail("");
  };

  const handleEdit = (user) => {
    setEditID(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <TextField
          id="outlined-basic"
          label="name"
          variant="outlined"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <TextField
          id="outlined-basic"
          label="email"
          variant="outlined"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" variant="contained" sx={{marginLeft:5}}>
            {editID?"update":"add"}
        </Button>
      </form>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            Name:{user.name}
            <br />
            Email:{user.email}
            <br />
            <Button
              variant="contained"
              sx={{ marginRight: 2 }}
              onClick={() => handleEdit(user)}
            >
              edit
            </Button>
            <Button
              variant="contained"
              onClick={() => dispatch(deleteUser(user.id))}
            
            >
              delete
            </Button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default CrudApp;
