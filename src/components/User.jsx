import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import userSlice from "../slices/userSlice";

const User = () => {
  let users = useSelector((state) => state.users);
  let dispatch = useDispatch();
  let [name, setName] = useState("");
  let { addUser, removeUser } = userSlice.actions;

  return (
    <div>
      <h3>مدیریت کاربران:</h3>
      <input
        type="text"
        placeholder="افزودن کاربر"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <button
        onClick={() => {
          dispatch(addUser(name));
          setName("");
        }}
      >
        افزودن کاربر
      </button>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name}
            <button onClick={() =>{ dispatch(removeUser(user.id))}
              }>
              حذف</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default User;
