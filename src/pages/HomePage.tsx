import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import LiveConcerts from '../components/home/LiveConcerts';
import UpcomingConcerts from '../components/home/UpcomingConcerts';
import PopularArtists from '../components/home/PopularArtists';
import Features from '../components/home/Features';
import Testimonials from '../components/home/Testimonials';
import Stats from '../components/home/Stats';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        <Hero />
        <LiveConcerts />
        <UpcomingConcerts />
        <Features />
        <PopularArtists />
        <Stats />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
