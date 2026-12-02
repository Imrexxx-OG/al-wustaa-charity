import React from 'react';
import Hero from '../components/Hero';
import Outreach from '../components/Outreach';
import About from '../components/About';
import Activities from '../components/Activities';
import BookPromo from '../components/BookPromo';
import Donations from '../components/Donations';

export default function Home() {
  return (
    <>
      <Hero />
      <Outreach />
      <About />
      <Activities />
      <BookPromo />
      <Donations />
    </>
  );
}
