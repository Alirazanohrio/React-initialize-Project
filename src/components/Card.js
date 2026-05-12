function Card({ title, description }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{description}</p>
      <span className="card-button">Learn More</span>
    </div>
  );
}

export default Card;
