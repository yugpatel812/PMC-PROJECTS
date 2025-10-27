function Navbar({ userEmail, onLogout }) {
  return (
    <nav className="navbar">
      <span>Logged in as Email: {userEmail}</span>
      <button onClick={onLogout}>Logout</button>
    </nav>
  );
}

export default Navbar;
