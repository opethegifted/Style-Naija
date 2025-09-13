import React from "react";

const Signup = () => {
  return (
    <div>
      <h1>Signup</h1>
      <form>
        <input type="text" placeholder="Name" /><br />
        <input type="email" placeholder="Email" /><br />
        <input type="password" placeholder="Password" /><br />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default Signup;
