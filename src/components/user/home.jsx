import React from "react";
import { NavLink } from "react-router-dom";

const Home = () => {
  // Dummy top products data
  const topProducts = [
    {
      id: 1,
      name: "Mountain Bike X100",
      description: "High-performance mountain bike for all terrains.",
      price: "₹15,999",
    },
    {
      id: 2,
      name: "Roadster Helmet",
      description: "Lightweight helmet with advanced safety features.",
      price: "₹1,299",
    },
    {
      id: 3,
      name: "LED Bicycle Lights",
      description: "Rechargeable front & rear lights for night rides.",
      price: "₹799",
    }
  ];

  return (
    <div>

      {/* 🚀 Hero Section */}
      <section
        className="py-5 text-white"
        style={{
          backgroundColor: '#0288d1',
          backgroundImage: 'linear-gradient(135deg, #0288d1, #81d4fa)',
        }}
        id="home"
      >
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6 text-center text-md-start">
              <h1 className="display-4 fw-bold">
                Discover Premium Cycling Gear
              </h1>
              <p className="lead">
                🚴‍♂️ Quality Bikes, Accessories, and More — Cycle Mart Delivers Excellence!
              </p>
             
            </div>

            <div className="col-md-6 text-center">
              <div style={{
                width: '100%',
                height: '300px',
                backgroundColor: '#81d4fa',
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
              }}>
                <h2 className="text-white">🚴‍♀️ Hero Image Here</h2>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🏆 Top Products Section */}
      <section className="container my-5">
        <h2 className="text-center mb-4 text-primary">🔥 Top Products</h2>
        <div className="row g-4">

          {topProducts.map(product => (
            <div className="col-md-4" key={product.id}>
              <div className="card h-100 shadow-sm border-0">
                <div style={{
                  height: '200px',
                  backgroundColor: '#b3e5fc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  borderRadius: '10px 10px 0 0',
                }}>
                  🛒
                </div>
                <div className="card-body text-center">
                  <h5 className="card-title text-primary">{product.name}</h5>
                  <p className="card-text text-muted">{product.description}</p>
                  <h6 className="text-success">{product.price}</h6>
                  <NavLink to="/category" className="btn btn-primary btn-sm mt-2">
                    Buy Now
                  </NavLink>
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* 🎯 Call-to-Action Section */}
      <section className="text-center p-5" style={{ backgroundColor: '#007bb5', color: 'white' }}>
        <h2 className="fw-bold mb-3">Ready to Ride?</h2>
        <p className="lead mb-4">
          Find the perfect cycle and accessories to enhance your adventure.
        </p>
        <NavLink to="/category" className="btn btn-light btn-lg fw-bold">
          Explore Now 🚴‍♂️
        </NavLink>
      </section>

    </div>
  );
};

export default Home;
