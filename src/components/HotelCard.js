
function HotelCard({ hotel }) {
  return (
    <div
      className="card shadow-sm p-2 m-2"
      style={{ width: "250px", borderRadius: "15px" }}
    >
      <img
        src={hotel.image}
        alt={hotel.name}
        className="card-img-top rounded"
        style={{ height: "150px", objectFit: "cover" }}
      />
      <div className="card-body text-center">
        <h6 className="card-title mb-2">{hotel.name}</h6>
        <p className="text-muted" style={{ fontSize: "0.85rem" }}>
          {hotel.location}
        </p>
        <p className="fw-bold text-success">₹{hotel.price}/night</p>
        <button className="btn btn-outline-success btn-sm">
          Book Now
        </button>
      </div>
    </div>
  );
}

export default HotelCard;
