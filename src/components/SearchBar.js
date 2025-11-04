import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter' && query.trim() !== '') {
      navigate(`/city/${query.trim()}`);
    }
  };

  return (
    <div className="container text-center">
      <h1 className="head">Asif Amber Student</h1>

      <nav className="d-flex justify-content-end align-items-center flex-row gap-3 p-3">
        <button className="btn bg-transparent border-0">
          <img
            src="https://png.pngtree.com/png-clipart/20221220/original/pngtree-green-download-button-png-image_8789260.png"
            width="40"
            height="40"
            alt="Download"
          />
        </button>

        <button className="btn bg-transparent border-0">
          <img
            src="https://tse3.mm.bing.net/th/id/OIP.gZIolwrHuR5RhyipZAUDVAHaH0?pid=Api&P=0&h=180"
            width="40"
            height="40"
            alt="Favorites"
          />
        </button>

        <button className="btn bg-transparent border-0">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.c6gtvY7daSHqq6rqKyVTsgAAAA?pid=Api&P=0&h=180"
            width="40"
            height="40"
            alt="Profile"
          />
        </button>

        <button className="btn btn-success px-3 py-1" onClick={()=>navigate("/login")}>Login</button>
      </nav>

      <h3>Home away from home</h3>
      <p>Book student accommodations near top universities and cities across the globe.</p>

      <div className="d-flex justify-content-center align-items-center gap-2 mt-3">
        <input
          type="search"
          placeholder="Search by City or Property"
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleSearch}
          className="form-control w-50 mx-auto"
        />
      </div>

      <div className="second-container mt-4">
        <h4>Popular Cities Across the Globe</h4>
      </div>
    </div>
  );
}

export default SearchBar;
