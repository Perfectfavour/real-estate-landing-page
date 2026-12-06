import BackToTop from './components/BackToTop';
import BlogSection from './components/BlogSection';
import CommitmentSection from './components/CommitmentSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HomeProjects from './components/HomeProjects';
import NavBar from './components/NavBar';
import PartnerLogos from './components/PartnerLogos';
import SignatureDevelopments from './components/SignatureDevelopments';
import SolutionsSlider from './components/SolutionsSlider';
import TestimonialsCarousel from './components/TestimonialsCarousel';

function App() {
  return (
    <div className="container-fluid m-0 p-0 overflow-hidden">
      <NavBar />
      <main>
        <Hero />
        <CommitmentSection />
        <PartnerLogos />
        <SolutionsSlider />
        <SignatureDevelopments />
        <HomeProjects />
        <TestimonialsCarousel />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
