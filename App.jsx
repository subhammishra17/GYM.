import { Routes, Route } from "react-router-dom"; // Fixes "Routes is not defined"
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Navbar/Hero/Hero"; // Correct nested path
import Choices from "./Choices";
import Testimonial from "./Testimonial";
import TrainingPrograms from "./TrainingPrograms";
import JOURNEY from "./Journay"; // Matches your "Journay.jsx" filename
import Footer from "./Footer";
import Program from "./Program";
import Training from "./Trainigpages"; // Matches your "Trainigpages.jsx" filename
import Pricing from "./Pricing";

const App = () => {
  return (
    <div className="bg-red-500">
      <Navbar />
      
      <Routes>
        
        <Route path="/programs" element={<Program />} />
        <Route path="/training" element={<Training />} />
        <Route path="/pricing" element={<Pricing />} />
      </Routes>

      <Hero />
      <JOURNEY />
      <Choices />
      <Testimonial />
      <TrainingPrograms />
      <Footer />
    </div>
  );
};

export default App;