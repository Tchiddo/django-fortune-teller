import { BrowserRouter, Routes, Route } from 'react-router-dom';
import React from 'react';
import HomePage from './components/HomePage';
import Navbar from './components/Embedded/Navbar';
import Footer from './components/Embedded/Footer';



function App() {

  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
      
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;