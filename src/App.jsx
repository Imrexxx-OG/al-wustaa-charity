import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToHash from './components/ScrollToHash';
import Home from './pages/Home';
import OutreachPage from './pages/OutreachPage';
import Volunteer from './pages/Volunteer';
import Gallery from './pages/Gallery';

function NotFound() {
  return (
    <section className="page-simple">
      <h1>Page not found</h1>
      <p>That page doesn't exist.</p>
      <Link className="btn btn-purple" to="/">Back to home</Link>
    </section>
  );
}

export default function App() {
  return (
    <div className="App">
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollToHash />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/outreach" element={<OutreachPage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/gallery/:year" element={<Gallery />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
