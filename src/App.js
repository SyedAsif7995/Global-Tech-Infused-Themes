import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CityPage from './pages/CityPage';
import CollegePage from './pages/CollegePage';
import Home from './pages/Home';
import LoginPage from './pages/LoginPage';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<h2 className="text-center mt-5 text-danger">Page Not Found</h2>} />
         <Route path="/login" element={<LoginPage/>}/>
        <Route path="/" element={<Home />} />
        <Route path="/city/:name" element={<CityPage />} />
        <Route path="/college/:name" element={<CollegePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
