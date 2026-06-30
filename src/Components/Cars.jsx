import React, { useEffect, useState } from "react";
import "./Cars.css";

// Locally-defined BMW models. Images are public Unsplash URLs.
const LOCAL_BMW = [
  {
    id: "bmw-1",
    title: "BMW M3 Competition",
    description:
      "High-performance sedan with a twin-turbo 3.0L inline-6 producing 503 hp and an 8-speed M Steptronic transmission.",
    model: "M3",
    category: "Sedan",
    price: 84900,
    discountPercentage: 3,
    rating: 4.9,
    availabilityStatus: "In Stock",
    stock: 6,
    horsepower: 503,
    topSpeed: 290,
    zeroToSixty: 3.8,
    thumbnail:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
  },
  {
    id: "bmw-2",
    title: "BMW M4 Competition",
    description:
      "Coupe twin of the M3, pairing aggressive styling with rear-wheel drive dynamics and M xDrive AWD option.",
    model: "M4",
    category: "Coupe",
    price: 88900,
    discountPercentage: 0,
    rating: 4.8,
    availabilityStatus: "In Stock",
    stock: 8,
    horsepower: 503,
    topSpeed: 290,
    zeroToSixty: 3.8,
    thumbnail:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800",
  },
  {
    id: "bmw-3",
    title: "BMW iX M60",
    description:
      "All-electric luxury SAV with dual motors, 610 hp and up to 288 miles of EPA-estimated range.",
    model: "iX",
    category: "Electric SUV",
    price: 111500,
    discountPercentage: 2,
    rating: 4.7,
    availabilityStatus: "In Stock",
    stock: 4,
    horsepower: 610,
    topSpeed: 250,
    zeroToSixty: 3.6,
    thumbnail:
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800",
  },
  {
    id: "bmw-4",
    title: "BMW i4 M50",
    description:
      "First fully-electric M performance car, an M-tuned Gran Coupe with 536 hp and adaptive M suspension.",
    model: "i4",
    category: "Electric Gran Coupe",
    price: 69900,
    discountPercentage: 5,
    rating: 4.7,
    availabilityStatus: "In Stock",
    stock: 10,
    horsepower: 536,
    topSpeed: 225,
    zeroToSixty: 3.9,
    thumbnail:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800",
  },
  {
    id: "bmw-5",
    title: "BMW X5 M Competition",
    description:
      "Performance luxury SUV powered by a 4.4L M TwinPower Turbo V8 with 617 hp and M Sport exhaust.",
    model: "X5 M",
    category: "Performance SUV",
    price: 112095,
    discountPercentage: 0,
    rating: 4.8,
    availabilityStatus: "In Stock",
    stock: 5,
    horsepower: 617,
    topSpeed: 290,
    zeroToSixty: 3.7,
    thumbnail:
      "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800",
  },
  {
    id: "bmw-6",
    title: "BMW X7 M60i",
    description:
      "Flagship luxury SAV with a 4.4L twin-turbo V8, executive seating and crystal-headlight detailing.",
    model: "X7",
    category: "Luxury SUV",
    price: 109045,
    discountPercentage: 4,
    rating: 4.6,
    availabilityStatus: "In Stock",
    stock: 3,
    horsepower: 523,
    topSpeed: 250,
    zeroToSixty: 4.5,
    thumbnail:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800",
  },
  {
    id: "bmw-7",
    title: "BMW 7 Series 760i xDrive",
    description:
      "Full-size luxury sedan with a 4.4L twin-turbo V8, 31.3-inch Theater Screen and Executive Drive suspension.",
    model: "7 Series",
    category: "Luxury Sedan",
    price: 97500,
    discountPercentage: 0,
    rating: 4.7,
    availabilityStatus: "Low Stock",
    stock: 2,
    horsepower: 536,
    topSpeed: 250,
    zeroToSixty: 4.1,
    thumbnail:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
  },
  {
    id: "bmw-8",
    title: "BMW M8 Competition Gran Coupe",
    description:
      "Top-tier performance coupe with 617 hp, carbon-fiber roof and M-specific chassis tuning.",
    model: "M8",
    category: "Performance Coupe",
    price: 142995,
    discountPercentage: 0,
    rating: 4.9,
    availabilityStatus: "In Stock",
    stock: 3,
    horsepower: 617,
    topSpeed: 305,
    zeroToSixty: 3.0,
    thumbnail:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800",
  },
  {
    id: "bmw-9",
    title: "BMW Z4 M40i",
    description:
      "Pure roadster with a 3.0L turbo inline-6, rear-wheel drive and an 8-speed ZF automatic.",
    model: "Z4",
    category: "Roadster",
    price: 65900,
    discountPercentage: 6,
    rating: 4.6,
    availabilityStatus: "In Stock",
    stock: 7,
    horsepower: 382,
    topSpeed: 250,
    zeroToSixty: 4.1,
    thumbnail:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
  },
  {
    id: "bmw-10",
    title: "BMW i7 xDrive60",
    description:
      "All-electric flagship sedan with dual motors, 536 hp and 31.3-inch 8K Theater Screen in the rear.",
    model: "i7",
    category: "Electric Luxury Sedan",
    price: 119300,
    discountPercentage: 0,
    rating: 4.8,
    availabilityStatus: "In Stock",
    stock: 4,
    horsepower: 536,
    topSpeed: 240,
    zeroToSixty: 4.5,
    thumbnail:
      "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=800",
  },
  {
    id: "bmw-11",
    title: "BMW X3 M40i",
    description:
      "Sporty mid-size SAV with a 3.0L turbo inline-6, adaptive M suspension and xDrive AWD.",
    model: "X3",
    category: "SUV",
    price: 56900,
    discountPercentage: 3,
    rating: 4.6,
    availabilityStatus: "In Stock",
    stock: 12,
    horsepower: 382,
    topSpeed: 250,
    zeroToSixty: 4.4,
    thumbnail:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800",
  },
  {
    id: "bmw-12",
    title: "BMW XM Label Red",
    description:
      "BMW M's first standalone electrified SUV — a 4.4L twin-turbo V8 plug-in hybrid producing 738 hp.",
    model: "XM",
    category: "Performance Hybrid SUV",
    price: 159000,
    discountPercentage: 0,
    rating: 4.9,
    availabilityStatus: "Low Stock",
    stock: 1,
    horsepower: 738,
    topSpeed: 290,
    zeroToSixty: 3.2,
    thumbnail:
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800",
  },
];

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulated fetch delay so the loading state is visible.
    const timer = setTimeout(() => {
      setCars(LOCAL_BMW);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <header className="page-header">
        <h1>BMW</h1>
        <p>Sheer Driving Pleasure</p>
      </header>

      <main className="container py-3">
        {loading && (
          <p className="text-center loading-text">Loading BMW lineup...</p>
        )}

        {error && (
          <p className="text-center error-text">{error}</p>
        )}

        {!loading && !error && (
          <div className="row">
            {cars.map((car) => {
              const discountedPrice =
                car.price - (car.price * car.discountPercentage) / 100;
              return (
                <div className="col-md-6 col-lg-4 mb-4" key={car.id}>
                  <article className="car-card card">
                    <div className="img-wrap">
                      <img
                        src={car.thumbnail}
                        className="car-img"
                        alt={car.title}
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800";
                        }}
                      />
                      <span className="category-badge">{car.category}</span>
                    </div>

                    <div className="card-body">
                      <h3 className="card-title">{car.title}</h3>
                      <p className="brand">{car.model}</p>

                      <p className="description">{car.description}</p>

                      <div className="specs-row">
                        <div className="spec">
                          <span className="spec-label">HP</span>
                          <span className="spec-value">{car.horsepower}</span>
                        </div>
                        <div className="spec">
                          <span className="spec-label">0-60</span>
                          <span className="spec-value">
                            {car.zeroToSixty}s
                          </span>
                        </div>
                        <div className="spec">
                          <span className="spec-label">Top</span>
                          <span className="spec-value">
                            {car.topSpeed} km/h
                          </span>
                        </div>
                      </div>

                      <div className="price-row">
                        <span className="price">
                          ${discountedPrice.toLocaleString(undefined, {
                            maximumFractionDigits: 0,
                          })}
                        </span>
                        {car.discountPercentage > 0 && (
                          <span className="price-original">
                            ${car.price.toLocaleString()}
                          </span>
                        )}
                      </div>

                      <div className="meta-row">
                        <span className="meta-chip">
                          {car.availabilityStatus}
                        </span>
                        <span className="meta-chip">
                          ★ {car.rating}
                        </span>
                        <span className="meta-chip">
                          {car.stock} in stock
                        </span>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <footer className="page-footer">
        BMW — Ultimate Driving Machine
      </footer>
    </>
  );
};

export default Cars;
