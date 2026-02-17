import { Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Collection from "./pages/Collection";
import Contact from "./Pages/Contact";
import Home from "./Pages/Home";
import ProductDetails from "./Pages/ProductDetails";
import FestiveWear from "./pages/FestiveWear";
import Kurti from "./pages/Kurti";
import Designer from "./pages/Designer";
import Saree from "./pages/Saree";

export default function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <Box sx={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/festive" element={<FestiveWear />} />
          <Route path="/kurti" element={<Kurti />} />
          <Route path ="/designer" element={<Designer />} />
          <Route path="/sarees" element={<Saree />} />


        </Routes>
      </Box>

      {/* Footer */}
      <Footer />
    </Box>
  );
}
