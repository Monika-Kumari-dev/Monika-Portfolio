import "./App.css";
import { Navbar } from "./assets/components/Navbar";
import { Hero } from "./assets/components/Hero";
import { Project } from "./assets/components/Project";
import { Contact } from "./assets/components/Contact";
import {useState,useEffect} from "react";
function App(){
   const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);
  return(
    <div className="app">
  <Navbar/>

  <Project/> 
    <Contact/>
    <Hero/>

      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p> &copy; 2025 PedroTech. All rights reserved.</p>
      </motion.footer>
  <>
 
  </>
  </div>
  );
}
export default App;