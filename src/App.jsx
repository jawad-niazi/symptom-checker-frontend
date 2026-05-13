import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import BodySelect from "./pages/BodySelect";
import Symptoms from "./pages/Symptoms";
import Result from "./pages/Result";
import HowItWorks from "./pages/HowItWorks";
import FAQ        from "./pages/FAQ";


function App() {
  return (
   <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/body" element={<BodySelect />} />
      <Route path="/symptoms/:bodyPart" element={<Symptoms />} />
      <Route path="/result" element={<Result />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/faq" element={<FAQ />} />
    </Routes>
  );
}

export default App;
