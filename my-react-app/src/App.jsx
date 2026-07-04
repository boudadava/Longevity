import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Kontakt from "./components/Kontakt";
import Footer from "./components/Footer";

function App() {
  const path = window.location.pathname;

  if (path === "/kontakt") {
    return <Kontakt />;
  }

  return (
    <div className="font-sans text-[#1A1A1A] bg-[#F4EFF7]">
      <Header />
      <Hero />

      <div className="pt-20">
        <About />
        <Services />
        <Gallery />
      </div>

      <Footer />
    </div>
  );
}

export default App;
