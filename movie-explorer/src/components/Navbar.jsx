import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-linear-to-r from-gray-900 via-black to-gray-900 shadow-xl sticky top-0 z-50">
      <div className="max-w-8xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link
            to="#"
            className="text-yellow-400 text-3xl font-extrabold  tracking-wide hover:scale-105 transition duration-400"
          >
            🎞Movie Explorer
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-white px-4 py-2 rounded-lg hover:bg-yellow-400 hover:text-black transition-all duration-300"
            >
              Home
            </Link>
            <Link
              to="/movies"
              className="text-white px-4 py-2 rounded-lg hover:bg-yellow-400 hover:text-black transition-all duration-300"
            >
              Movies
            </Link>
            <Link
              to="/fav"
              className="text-white px-4 py-2 rounded-lg hover:bg-yellow-400 hover:text-black transition-all duration-300"
            >
              Favourite
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
