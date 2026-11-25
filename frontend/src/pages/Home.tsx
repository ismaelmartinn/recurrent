import ComoFunciona from "../components/ComoFunciona";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Caracteristicas from "../components/Caracteristicas";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ComoFunciona />
        <Caracteristicas />
      </main>
      <Footer />
    </>
  );
}
