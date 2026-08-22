import "./App.css";
import { Navbar } from "./assets/components/Navbar";
import { Hero } from "./assets/components/Hero";
import { Project } from "./assets/components/Project";
import { Contact } from "./assets/components/Contact";
import {useState,useEffect} from "react";
import emailjs from "@emailjs/browser" 
import { motion } from "framer-motion";
import StarfieldBackground from "./assets/StarfieldBackground";
function App(){
   const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);
  return(
    <>
      <StarfieldBackground />
    <div className={`app ${isLoaded ? "loaded" : ""}`}>
      <Navbar/>
      <Hero/>
      <Project/>
      <Contact/>

    

      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p> &copy; 2026 Monika. All rights reserved.</p>
      </motion.footer>
  

  
  </div>
  </>
  );
}
export default App;