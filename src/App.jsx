import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Nav from './components/user/nav';
import Home from './components/user/home';
import Category from './components/user/category';
import Footer from './components/user/footer';

function App() {
  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category" element={<Category />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
