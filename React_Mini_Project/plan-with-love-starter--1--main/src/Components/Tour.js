import Card from "./Card";

function Tour({ tours, removeTour }) {
  return (
    <div className="tour-details">
      <h2 className="tour-heading">Plan With Love</h2>
      {tours.map((tour) => (
        <Card key={tour.id} {...tour} removeTour={removeTour} />
      ))}
    </div>
  );
}

export default Tour;
