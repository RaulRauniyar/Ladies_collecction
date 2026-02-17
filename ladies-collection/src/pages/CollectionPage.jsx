import { Container, Typography, Box, IconButton } from "@mui/material";
import ProductCard from "../components/ProductCard";
import { useEffect, useRef, useState } from "react";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import CollectionCardPage from "../components/CollectionCardPage";

export default function CollectionPage() {
  const [products, setProducts] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetch("/data/products.json")
      .then(res => res.json())
      .then(data => setProducts(Array.isArray(data) ? data : [data]));
  }, []);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
  };

  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h4" textAlign="center" gutterBottom>
        Our Exclusive Collection
      </Typography>

      <Box sx={{ position: "relative", mt: 4 }}>
        {/* LEFT ARROW (Laptop only) */}
        <IconButton
          onClick={scrollLeft}
          sx={{
            display: { xs: "none", md: "flex" },
            position: "absolute",
            left: -20,
            top: "50%",
            transform: "translateY(-50%)",
            bgcolor: "#fff",
            boxShadow: 3,
            zIndex: 10,
            "&:hover": { bgcolor: "#f5f5f5" }
          }}
        >
          <ArrowBackIosNewIcon />
        </IconButton>

        {/* SCROLL CONTAINER */}
        <Box
          ref={scrollRef}
          sx={{
            display: "flex",
            gap: 3,
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            px: 1,
            "&::-webkit-scrollbar": { display: "none" }
          }}
        >
          {products.map(p => (
            <Box
              key={p.id}
              sx={{
                minWidth: { xs: "85%", sm: "60%", md: "33%" },
                scrollSnapAlign: "center"
              }}
            >
              <CollectionCardPage product={p} />
            </Box>
          ))}
        </Box>

        {/* RIGHT ARROW (Laptop only) */}
        <IconButton
          onClick={scrollRight}
          sx={{
            display: { xs: "none", md: "flex" },
            position: "absolute",
            right: -20,
            top: "50%",
            transform: "translateY(-50%)",
            bgcolor: "#fff",
            boxShadow: 3,
            zIndex: 10,
            "&:hover": { bgcolor: "#f5f5f5" }
          }}
        >
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>
    </Container>
  );
}
