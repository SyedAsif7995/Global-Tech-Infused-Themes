import { useNavigate, useParams } from "react-router-dom";
import CollegeCard from "../components/CollegeCard";

function CityPage() {
  const { name } = useParams();
  const navigate = useNavigate();

  const cityColleges = {
    uk: [
      { id: 1, name: "University of Oxford", image: "https://tse2.mm.bing.net/th/id/OIP.Vv8rUOeC8o8lZjA0G7qzYwHaE8?pid=Api&P=0&h=180" },
      { id: 2, name: "University of Cambridge", image: "https://tse2.mm.bing.net/th/id/OIP.bXGxghEZxhb1VrLrCpnLHgHaEK?pid=Api&P=0&h=180" },
      { id: 3, name: "Imperial College London", image: "https://tse4.mm.bing.net/th/id/OIP.GXcOV2FKZQ8r88PTZV-f9gHaE8?pid=Api&P=0&h=180" },
      { id: 4, name: "University College London", image: "https://tse2.mm.bing.net/th/id/OIP.vbICfCmhiMEyNfjds1lCGAHaE7?pid=Api&P=0&h=180" },
      { id: 5, name: "University of Edinburgh", image: "https://tse2.mm.bing.net/th/id/OIP.M-3Y7k3A9P6pRfD4dH8hEAHaE8?pid=Api&P=0&h=180" },
    ],
    australia: [
      { id: 1, name: "University of Sydney", image: "https://tse2.mm.bing.net/th/id/OIP.xf8XfVhZVfUeDCOdyPcHLgHaE8?pid=Api&P=0&h=180" },
      { id: 2, name: "Monash University", image: "https://tse2.mm.bing.net/th/id/OIP.yfCV7jhFZzzg84M1U0MLsgHaE8?pid=Api&P=0&h=180" },
      { id: 3, name: "University of Melbourne", image: "https://tse3.mm.bing.net/th/id/OIP.6Eq3I7ZPj-Ut5nNwD7XglgHaE8?pid=Api&P=0&h=180" },
      { id: 4, name: "Queensland University", image: "https://tse2.mm.bing.net/th/id/OIP.6S4N_mQAZ1W1SpVZV-lLIAHaE8?pid=Api&P=0&h=180" },
      { id: 5, name: "UNSW Sydney", image: "https://tse1.mm.bing.net/th/id/OIP.38IdUQ9jchKpKw_NwaXcHgHaE7?pid=Api&P=0&h=180" },
    ],
    japan: [
  { id: 1, name: "University of Tokyo", image: "https://tse1.mm.bing.net/th/id/OIP.rgl1yD3Uqz8BzuxrFbIByAHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Kyoto University", image: "https://tse1.mm.bing.net/th/id/OIP.7uD6eD8jHuKaF2lWcR8KDwHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Osaka University", image: "https://tse1.mm.bing.net/th/id/OIP.eoK01D4pJQvx1Fw16HGr8gHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Tohoku University", image: "https://tse1.mm.bing.net/th/id/OIP.gBmnHaMNdg93mDyy-l5yOAHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Tokyo Institute of Technology", image: "https://tse1.mm.bing.net/th/id/OIP.6DSXgCcs33fDWpY4vVDg1wHaE8?pid=Api&P=0&h=180" },
],

canada: [
  { id: 1, name: "University of Toronto", image: "https://tse1.mm.bing.net/th/id/OIP.NG2l3iUIzC7uwr2eK1IYtAHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "McGill University", image: "https://tse3.mm.bing.net/th/id/OIP.gP-YjHajll5ykTjpvYUEUQHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "University of British Columbia", image: "https://tse3.mm.bing.net/th/id/OIP.kkvAqQwHe3t6lFfQk0CrHgHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "University of Alberta", image: "https://tse3.mm.bing.net/th/id/OIP.q2vuI5bzR2sBSuCng1gy3AHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "McMaster University", image: "https://tse4.mm.bing.net/th/id/OIP.4u7YdF6cZj2w7-vXU7M2AAHaE8?pid=Api&P=0&h=180" },
],

russia: [
  { id: 1, name: "Lomonosov Moscow State University", image: "https://tse2.mm.bing.net/th/id/OIP.cFS5uKRQz1JBLlHkIkkcJQHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Saint Petersburg State University", image: "https://tse2.mm.bing.net/th/id/OIP.LCNmrP6iqmKPwhjJ-SyjYwHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Novosibirsk State University", image: "https://tse2.mm.bing.net/th/id/OIP.Wtac1xRnWPaWNGUO2fBGvAHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Tomsk State University", image: "https://tse3.mm.bing.net/th/id/OIP.lTGDFhfjGyx-jhMoAb7WigHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Moscow Institute of Physics and Technology", image: "https://tse3.mm.bing.net/th/id/OIP.JbAdDozC7LuMqU0cE7LacQHaE8?pid=Api&P=0&h=180" },
],


  };

  const colleges = cityColleges[name.toLowerCase()] || [];

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4 text-primary">
        Top Colleges in {name.charAt(0).toUpperCase() + name.slice(1)}
      </h2>
      <div className="d-flex flex-wrap justify-content-center gap-3">
        {colleges.map((college) => (
          <div
            key={college.id}
            onClick={() => navigate(`/college/${college.name}`)}
            style={{ cursor: "pointer" }}
          >
            <CollegeCard college={college} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default CityPage;
