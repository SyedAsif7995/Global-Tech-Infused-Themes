import City from "../components/City";
import SearchBar from "../components/SearchBar";
import './Home.css';
function Home() {
  return (
    <div className="container">
    <SearchBar/>
      <City />
    </div>
  );
}

export default Home;
