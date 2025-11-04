import { Link } from "react-router-dom";

function City() {
  const cities = [
    {
      id: "1",
      name: "UK",
      src: "https://up.yimg.com/ib/th/id/OIP.CyD-d5UcgwjI-Ynu1LKacAHaEt?pid=Api&rs=1&c=1&qlt=95&w=152&h=97",
    },
    {
      id: "2",
      name: "Australia",
      src: "https://tse1.mm.bing.net/th/id/OIP.Al9yN0lfJ3X1Oh91_sTIcAHaEo?pid=Api&P=0&h=180",
    },
    {
      id: "3",
      name: "Japan",
      src: "https://tse1.mm.bing.net/th/id/OIP.v-Cl5X6sWKXQyZjGCXC1VQHaEo?pid=Api&P=0&h=180",
    },
    {
      id: "4",
      name: "Russia",
      src: "https://tse4.mm.bing.net/th/id/OIP.fgOPmt-ywLpxZR5xJzylqQHaFP?pid=Api&P=0&h=180",
    },
    {
      id: "5",
      name: "Canada",
      src: "https://tse4.mm.bing.net/th/id/OIP.Ltrv0nvnVZ8YmbeqqyuVXwHaEK?pid=Api&P=0&h=180",
    },
  ];

  return (
    <div className="d-flex flex-wrap justify-content-center gap-4 p-4">
      {cities.map((city) => (
        <div
          key={city.id}
          className="text-center shadow-sm p-3 rounded bg-light"
          style={{ width: "180px", cursor: "pointer" }}
        >
          <Link
            to={`/city/${city.name}`}
            className="text-decoration-none text-dark"
          >
            <img
              src={city.src}
              alt={city.name}
              width="150"
              height="100"
              className="rounded"
            />
            <h5 className="mt-2">{city.name}</h5>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default City;
