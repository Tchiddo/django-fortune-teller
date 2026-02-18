import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css'; 



export default function HomePage() {
  const navigate = useNavigate();

  return ( 
    <div className="homepage-container">
      <section className="home-section">
        <h1>Ligma Balls</h1> 
      </section>
    </div>
  );
}