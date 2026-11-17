import ComoFunciona from "../components/ComoFunciona";
import Header from "../components/Header";
// import Footer from "../components/Footer";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <main>
      <Header />
      <main>
        <section>
          <Hero />
        </section>
        <section>
          <ComoFunciona />
        </section>
      </main>
      {/* <Footer /> */}
    </main>
  );
}
