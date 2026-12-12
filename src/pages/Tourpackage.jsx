
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "../style/tourpackage.css";

const tours = [
  {
    id: 1,
    name: "Bali Escape",
    country: "Indonesia",
    location: "Bali, Indonesia",
    category: "Beach",
    price: 69999,
    days: "6 Days / 5 Nights",
    rating: "4.9",
    reviews: 248,
    tag: "BEST SELLER",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85",
    description:
      "Discover tropical beaches, lush rice terraces, ancient temples, and unforgettable sunsets.",
  },
  {
    id: 2,
    name: "Swiss Alpine Journey",
    country: "Switzerland",
    location: "Swiss Alps, Switzerland",
    category: "Mountain",
    price: 124999,
    days: "7 Days / 6 Nights",
    rating: "4.9",
    reviews: 186,
    tag: "PREMIUM",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1000&q=85",
    description:
      "Experience breathtaking alpine scenery, charming villages, and spectacular mountain views.",
  },
  {
    id: 3,
    name: "Paris Romantic Getaway",
    country: "France",
    location: "Paris, France",
    category: "City",
    price: 89999,
    days: "5 Days / 4 Nights",
    rating: "4.8",
    reviews: 172,
    tag: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85",
    description:
      "Explore iconic landmarks, elegant streets, beautiful architecture, and French culture.",
  },
  {
    id: 4,
    name: "Maldives Luxury Retreat",
    country: "Maldives",
    location: "Maldives",
    category: "Beach",
    price: 109999,
    days: "5 Days / 4 Nights",
    rating: "5.0",
    reviews: 143,
    tag: "LUXURY",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=85",
    description:
      "Relax in turquoise waters, white-sand beaches, and the peaceful beauty of island life.",
  },
  {
    id: 5,
    name: "Dubai City Experience",
    country: "UAE",
    location: "Dubai, UAE",
    category: "City",
    price: 59999,
    days: "4 Days / 3 Nights",
    rating: "4.8",
    reviews: 211,
    tag: "GREAT VALUE",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
    description:
      "Discover modern architecture, desert adventures, luxury shopping, and vibrant nightlife.",
  },
  {
    id: 6,
    name: "Breathtaking Bali Highlands",
    country: "Indonesia",
    location: "Ubud, Bali",
    category: "Adventure",
    price: 74999,
    days: "6 Days / 5 Nights",
    rating: "4.8",
    reviews: 129,
    tag: "ADVENTURE",
    image:
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1000&q=85",
    description:
      "Find hidden waterfalls, green landscapes, cultural treasures, and exciting outdoor escapes.",
  },
  {
    id: 7,
    name: "Tokyo Discovery",
    country: "Japan",
    location: "Tokyo, Japan",
    category: "Culture",
    price: 99999,
    days: "6 Days / 5 Nights",
    rating: "4.9",
    reviews: 167,
    tag: "CULTURE",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=85",
    description:
      "Experience futuristic city life, traditional temples, Japanese food, and vibrant neighborhoods.",
  },
  {
    id: 8,
    name: "Santorini Blue Escape",
    country: "Greece",
    location: "Santorini, Greece",
    category: "Beach",
    price: 114999,
    days: "6 Days / 5 Nights",
    rating: "4.9",
    reviews: 154,
    tag: "EXCLUSIVE",
    image:
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1000&q=85",
    description:
      "Enjoy whitewashed villages, blue-domed churches, coastal views, and magical sunsets.",
  },
];

const categories = [
  "All Destinations",
  "Beach",
  "Mountain",
  "City",
  "Adventure",
  "Culture",
];

const formatPrice = (price) =>
  `₹${price.toLocaleString("en-IN")}`;

export default function TourPackage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Destinations");
  const [sort, setSort] = useState("featured");

  const filteredTours = useMemo(() => {
    let result = tours.filter((tour) => {
      const matchesSearch =
        `${tour.name} ${tour.country} ${tour.location}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All Destinations" ||
        tour.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result = [...result].sort(
        (a, b) => Number(b.rating) - Number(a.rating)
      );
    }

    return result;
  }, [search, category, sort]);

  return (
    <main className="ww-tours">
      {/* HERO */}
      <section className="tours-hero">
        <div className="tours-hero-shade"></div>

        <div className="tours-hero-content">
          <span className="tours-eyebrow">
            ✦ YOUR NEXT ADVENTURE STARTS HERE
          </span>

          <h1>
            Discover places.
            <br />
            <span>Collect memories.</span>
          </h1>

          <p>
            From dreamy beaches to extraordinary cities, find a journey
            that matches your travel style.
          </p>

          <a href="#explore-tours" className="tours-hero-button">
            Explore Packages <span>↘</span>
          </a>
        </div>

        <div className="tours-hero-bottom">
          <span>EXPLORE BEYOND THE ORDINARY</span>
          <span>WANDERWORLD · TRAVEL COLLECTION</span>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="tours-trust-strip">
        <div>
          <span className="trust-icon">✈</span>
          <div>
            <strong>Handpicked Trips</strong>
            <small>Destinations worth discovering</small>
          </div>
        </div>

        <div>
          <span className="trust-icon">◎</span>
          <div>
            <strong>Flexible Choices</strong>
            <small>Options for every travel style</small>
          </div>
        </div>

        <div>
          <span className="trust-icon">✦</span>
          <div>
            <strong>Memorable Experiences</strong>
            <small>Make every journey count</small>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="tours-explore" id="explore-tours">
        <div className="tours-heading">
          <div>
            <span className="tours-section-label">
              THE WORLD IS WAITING
            </span>

            <h2>
              Explore our <span>destinations.</span>
            </h2>

            <p>
              Discover your next escape from our curated travel collection.
            </p>
          </div>

          <div className="tours-result-count">
            <strong>{filteredTours.length.toString().padStart(2, "0")}</strong>
            <span>TRAVEL PACKAGES</span>
          </div>
        </div>

        {/* SEARCH */}
        <div className="tours-controls">
          <label className="tours-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search destinations, countries..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search travel packages"
            />
            {search && (
              <button
                type="button"
                className="tours-clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </label>

          <label className="tours-sort">
            <span>Sort by</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort travel packages"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </label>
        </div>

        {/* CATEGORY FILTER */}
        <div className="tours-categories">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={
                category === item
                  ? "tour-category active"
                  : "tour-category"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* TOUR CARDS */}
        {filteredTours.length > 0 ? (
          <div className="tours-grid">
            {filteredTours.map((tour) => (
              <article className="tour-card" key={tour.id}>
                <div className="tour-card-image">
                  <img src={tour.image} alt={tour.location} loading="lazy" />

                  <span className="tour-tag">{tour.tag}</span>

                  <span className="tour-rating">
                    <span>★</span> {tour.rating}
                    <small>({tour.reviews})</small>
                  </span>
                </div>

                <div className="tour-card-content">
                  <div className="tour-location">
                    <span>⌖</span> {tour.location}
                  </div>

                  <h3>{tour.name}</h3>

                  <p className="tour-description">
                    {tour.description}
                  </p>

                  <div className="tour-duration">
                    <span>◷</span> {tour.days}
                  </div>

                  <div className="tour-card-footer">
                    <div className="tour-price">
                      <small>Starting from</small>
                      <strong>{formatPrice(tour.price)}</strong>
                      <span>per person</span>
                    </div>

                    <Link
                      to="/book"
                      state={{
                        name: tour.name,
                        country: tour.country,
                        location: tour.location,
                        price: tour.price,
                        days: tour.days,
                        image: tour.image,
                      }}
                      className="tour-book-button"
                    >
                      Book Now <span>↗</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="tours-empty">
            <span>⌕</span>
            <h3>No destinations found</h3>
            <p>
              Try a different search term or choose another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All Destinations");
                setSort("featured");
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* CUSTOM TRIP CTA */}
      <section className="tours-custom-cta">
        <div>
          <span className="tours-section-label">SOMETHING DIFFERENT?</span>
          <h2>
            Your dream trip,
            <br />
            <span>your way.</span>
          </h2>
          <p>
            Have a destination in mind? Tell us what you imagine and explore
            the possibilities for your next adventure.
          </p>
          <Link to="/enquiry" className="tours-cta-button">
            Plan a Custom Trip <span>↗</span>
          </Link>
        </div>

        <div className="tours-cta-decoration" aria-hidden="true">
          <span>W</span>
          <small>WANDER FAR. FEEL MORE.</small>
        </div>
      </section>
    </main>
  );
}
