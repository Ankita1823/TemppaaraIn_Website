import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css';
import AnnouncementBar from './components/AnnouncementBar/AnnouncementBar';
import Navbar from './components/Navbar/Navbar';
import HeroBanner from './components/HeroBanner/HeroBanner';
import FlashSales from './components/FlashSales/FlashSales';
import CategorySection from './components/CategorySection/CategorySection';
import BestSelling from './components/BestSelling/BestSelling';
import PromoBanner from './components/PromoBanner/PromoBanner';
import ExploreProducts from './components/ExploreProducts/ExploreProducts';
import NewArrival from './components/NewArrival/NewArrival';
import FeatureCards from './components/FeatureCards/FeatureCards';
import ProductAdmin from './components/ProductAdmin/ProductAdmin';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="App">
      <AnnouncementBar />
      <Navbar />
      <main>
        <HeroBanner />
        <FlashSales />
        <CategorySection />
        <BestSelling />
        <PromoBanner />
        <ExploreProducts />
        <NewArrival />
        <FeatureCards />
        <ProductAdmin />
      </main>
      <Footer />
    </div>
  );
}

export default App;
