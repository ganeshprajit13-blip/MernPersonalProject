import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="flex justify-between items-center bg-green-900 text-white px-10 py-4">
      <h2>🌱CellSense</h2>
      <input
        type="text"
        placeholder="Search..."
        className="w-64 px-4 py-2 border border-gray-300 rounded-full text-sm text-white"
      />

      <nav className="flex gap-8">
        <Link to="/home" className="text-base hover:text-lime-400">Home</Link>
        <Link to="/about" className="text-base hover:text-lime-400">About</Link>
        <Link to="/services" className="text-base hover:text-lime-400">Services</Link>
        <Link to="/contact" className="text-base hover:text-lime-400">Contact</Link>
      </nav>
      
    </header>
  );
}

export default Header;