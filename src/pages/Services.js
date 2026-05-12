import Card from "../components/Card";
import services from "../data/data";

function Services() {
  return (
    <section className="section">
      <h1>Perfume Expertise</h1>
      <p>
        Discover the advanced skills and signature offerings that define Ali
        Raza’s perfumery practice.
      </p>

      <div className="services-grid">
        {services.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Services;
