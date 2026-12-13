
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Vision from "./components/Vision/Vision";
import LeadershipMessage from "./components/LeadershipMessage/LeadershipMessage";
import OurCompanies from "./components/OurCompanies/OurCompanies";
import Footer from "./components/Footer/Footer";

function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero />

        <About />
        <LeadershipMessage />

        <Vision />


        {/* <Mission /> */}
        <OurCompanies />

        <Footer />

      </main>
    </>
  );
}

export default App;
