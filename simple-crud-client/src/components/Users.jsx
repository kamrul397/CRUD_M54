import React from "react";

const Users = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic to add user will go here
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log("Adding user:", { name, email });
    e.target.reset();

    // save user to backend or state management(via server)
    fetch()
      .then((response) => response.json())
      .then((data) => {
        console.log("User added:", data);
      })
      .catch((error) => {
        console.error("Error adding user:", error);
      });
  };
  return (
    <div>
      {/* <h2>Users</h2> */}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" name="name" />
        <br />
        <input type="email" placeholder="Email" name="email" />
        <br />
        <button type="submit">Add User</button>
      </form>
    </div>
  );
};

export default Users;
