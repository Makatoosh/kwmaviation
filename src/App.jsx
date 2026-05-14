import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FleetEdit from './components/FleetEdit';
import Services from './components/Services';
import Experience from './components/Experience';
import Destinations from './components/Destinations';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <div className="min-h-screen bg-background text-text-main flex flex-col font-sans">
      <CustomCursor />
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />
        <FleetEdit />
        <Destinations />
        <Services />
        <Experience />
      </main>
      <Footer />
    </div>
  );
}

export default App;
