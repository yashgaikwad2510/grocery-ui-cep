import "../styles/navbar.css"

export default function Navbar({ searchTerm, setSearchTerm }) {
  return (
    <nav className="navbar">
      <h1 className="logo">fresh<span>direct</span></h1>

        <input
        className="search"
        type="text"
        placeholder="What's on your shopping list?"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="nav-actions">
        <button>Sign In</button>
        <button>🛒</button>
      </div>
    </nav>
  )
}
