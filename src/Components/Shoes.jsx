import axios from "axios";
import React, { useEffect, useState } from "react";
import "./Shoes.css";

// Locally-defined shoes to complement the 10 real products from DummyJSON.
// Images are public Unsplash URLs.
const LOCAL_SHOES = [
  {
    id: "local-1",
    title: "Adidas Ultraboost 22",
    description: "High-performance running shoes with responsive Boost midsole for maximum energy return.",
    brand: "Adidas",
    price: 189.99,
    discountPercentage: 15,
    rating: 4.6,
    availabilityStatus: "In Stock",
    stock: 25,
    thumbnail: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    id: "local-2",
    title: "Converse Chuck Taylor All Star",
    description: "Iconic canvas sneakers with timeless style, perfect for everyday casual wear.",
    brand: "Converse",
    price: 65.0,
    discountPercentage: 0,
    rating: 4.5,
    availabilityStatus: "In Stock",
    stock: 60,
    thumbnail: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500",
  },
  {
    id: "local-3",
    title: "New Balance 574 Core",
    description: "Classic retro running silhouette with ENCAP midsole support and suede overlays.",
    brand: "New Balance",
    price: 84.99,
    discountPercentage: 20,
    rating: 4.4,
    availabilityStatus: "In Stock",
    stock: 40,
    thumbnail: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500",
  },
  {
    id: "local-4",
    title: "Vans Old Skool",
    description: "The classic low-top skate shoe with the iconic side stripe and waffle rubber outsole.",
    brand: "Vans",
    price: 70.0,
    discountPercentage: 10,
    rating: 4.7,
    availabilityStatus: "In Stock",
    stock: 55,
    thumbnail: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500",
  },
  {
    id: "local-5",
    title: "Dr. Martens 1460",
    description: "Original 8-eye leather boot with signature yellow stitching and air-cushioned sole.",
    brand: "Dr. Martens",
    price: 169.99,
    discountPercentage: 0,
    rating: 4.8,
    availabilityStatus: "Low Stock",
    stock: 4,
    thumbnail: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500",
  },
  {
    id: "local-6",
    title: "Puma RS-X Reinvention",
    description: "Bold chunky sneaker with mixed-material upper and retro-futuristic design language.",
    brand: "Puma",
    price: 110.0,
    discountPercentage: 25,
    rating: 4.3,
    availabilityStatus: "In Stock",
    stock: 30,
    thumbnail: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500",
  },
  {
    id: "local-7",
    title: "Clarks Desert Boot",
    description: "Timeless chukka boot crafted from premium suede with a natural crepe sole.",
    brand: "Clarks",
    price: 145.0,
    discountPercentage: 0,
    rating: 4.6,
    availabilityStatus: "In Stock",
    stock: 18,
    thumbnail: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=500",
  },
  {
    id: "local-8",
    title: "Asics Gel-Kayano 29",
    description: "Premium stability running shoe with FF Blast Plus cushioning for long-distance comfort.",
    brand: "Asics",
    price: 159.99,
    discountPercentage: 12,
    rating: 4.7,
    availabilityStatus: "In Stock",
    stock: 22,
    thumbnail: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500",
  },
  {
    id: "local-9",
    title: "Reebok Classic Leather",
    description: "Clean, minimalist leather sneaker rooted in 80s running heritage.",
    brand: "Reebok",
    price: 79.99,
    discountPercentage: 30,
    rating: 4.2,
    availabilityStatus: "In Stock",
    stock: 35,
    thumbnail: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500",
  },
  {
    id: "local-10",
    title: "Timberland 6-Inch Premium Boot",
    description: "Waterproof wheat nubuck leather boot with seam-sealed construction and rugged lug sole.",
    brand: "Timberland",
    price: 198.0,
    discountPercentage: 0,
    rating: 4.9,
    availabilityStatus: "In Stock",
    stock: 12,
    thumbnail: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500",
  },
  {
    id: "local-11",
    title: "Nike Air Force 1 '07",
    description: "Legendary basketball silhouette with crisp leather upper and encapsulated Air-Sole unit.",
    brand: "Nike",
    price: 114.99,
    discountPercentage: 5,
    rating: 4.8,
    availabilityStatus: "In Stock",
    stock: 48,
    thumbnail: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=500",
  },
  {
    id: "local-12",
    title: "Birkenstock Arizona",
    description: "Two-strap slide sandal with contoured cork footbed that molds to your foot shape.",
    brand: "Birkenstock",
    price: 99.99,
    discountPercentage: 0,
    rating: 4.5,
    availabilityStatus: "In Stock",
    stock: 33,
    thumbnail: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500",
  },
];

const Shoes = () => {
  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [menRes, womenRes] = await Promise.all([
          axios.get("https://dummyjson.com/products/category/mens-shoes?limit=20"),
          axios.get("https://dummyjson.com/products/category/womens-shoes?limit=20"),
        ]);
        const apiShoes = [...menRes.data.products, ...womenRes.data.products];
        // Dedupe in case any id overlaps
        const seen = new Set(apiShoes.map((s) => s.id));
        const uniqueLocal = LOCAL_SHOES.filter((s) => !seen.has(s.id));
        setShoes([...apiShoes, ...uniqueLocal]);
      } catch (err) {
        // If the API fails, still show the local shoes
        console.error(err);
        setShoes(LOCAL_SHOES);
        setError(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <header className="page-header">
        <h1>Shoes</h1>
        <p>Step up your style</p>
      </header>

      <main className="container py-3">
        {loading && (
          <p className="text-center loading-text">Loading shoes...</p>
        )}

        {error && (
          <p className="text-center error-text">{error}</p>
        )}

        {!loading && !error && (
          <div className="row">
            {shoes.map((shoe) => {
              const discountedPrice =
                shoe.price - (shoe.price * shoe.discountPercentage) / 100;
              return (
                <div className="col-md-6 col-lg-3 mb-4" key={shoe.id}>
                  <article className="shoe-card card">
                    <img
                      src={shoe.thumbnail || shoe.images?.[0]}
                      className="shoe-img"
                      alt={shoe.title}
                    />

                    <div className="card-body">
                      <h3 className="card-title">{shoe.title}</h3>
                      <p className="brand">{shoe.brand || shoe.category}</p>

                      <p className="description">{shoe.description}</p>

                      <div className="price-row">
                        <span className="price">${discountedPrice.toFixed(2)}</span>
                        {shoe.discountPercentage > 0 && (
                          <span className="price-original">${shoe.price}</span>
                        )}
                      </div>

                      <div className="meta-row">
                        <span className="meta-chip">
                          {shoe.availabilityStatus || "In Stock"}
                        </span>
                        <span className="meta-chip">
                          ★ {shoe.rating}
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
        Powered by DummyJSON
      </footer>
    </>
  );
};

export default Shoes;
