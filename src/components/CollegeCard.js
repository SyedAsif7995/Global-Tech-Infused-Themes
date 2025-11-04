import { Link } from "react-router-dom";

function CollegeCard({ college }) {
  return (
    <div
      className="card shadow-sm p-2 m-2"
      style={{ width: "250px", borderRadius: "15px" }}
    >
      <img
        src={college.image}
        alt={college.name}
        className="card-img-top rounded"
        style={{ height: "150px", objectFit: "cover" }}
      />
      <div className="card-body text-center">
        <h6 className="card-title mb-2">{college.name}</h6>
        <p className="text-muted" style={{ fontSize: "0.85rem" }}>
          {college.location}
        </p>
        <Link
          to={`/college/${college.id}`}
          className="btn btn-outline-primary btn-sm"
        >
          View Hotels Nearby
        </Link>
      </div>
    </div>
  );
}

export default CollegeCard;
