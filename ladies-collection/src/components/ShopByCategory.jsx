import { Box, Typography, Container } from "@mui/material";
import { Link } from "react-router-dom";
import { useState } from "react";

const categories = [
  {
    title: "Sarees & Lehengas",
    image: "/assets/HomeImage/Home1IMG_4250.jpg",
    path: "/sarees"
  },
  {
    title: "Kurtis",
    image: "/assets/Categories/Kurti/kurti-image26.jpeg",
    path: "/kurti"
  },
  {
    title: "Festive Wear",
    image: "/assets/Categories/Festive/Saree4.JPG",
    path: "/festive"
  },
  {
    title: "Designer Collection",
    image: "/assets/Categories/Designer/kurti2.jpg",
    path: "/designer"
  }
];

export default function ShopByCategory() {
  const [loaded, setLoaded] = useState({});

  return (
    <Box
      sx={{
        py: 8,
        backgroundColor: "#faf7f4",
        borderTop: "10px solid #e6b00dff",
        borderBottom: "1px solid #e0e0e0"
      }}
    >
      <Container>
        <Typography
          variant="h4"
          textAlign="center"
          fontWeight={700}
          mb={2}
          color="#7A0C0C"
        >
          Shop by Category
        </Typography>

        <Typography
          variant="h6"
          textAlign="center"
          fontWeight={400}
          mb={5}
          color="#7A0C0C"
        >
          Explore our curated collections
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "repeat(4, 1fr)"
            },
            gap: 3
          }}
        >
          {categories.map((cat, index) => (
            <Box
              key={index}
              component={Link}
              to={cat.path}
              sx={{
                textDecoration: "none",
                position: "relative",
                height: 260,
                borderRadius: 3,
                overflow: "hidden",
                boxShadow: 4,
                border: "4px solid #FFD700",
                transition: "all 0.4s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 8,
                  borderColor: "#e6b00dff"
                }
              }}
            >
              {/* ✅ LAZY IMAGE */}
              <Box
                component="img"
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                onLoad={() =>
                  setLoaded(prev => ({ ...prev, [index]: true }))
                }
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: loaded[index] ? 1 : 0,
                  transition: "opacity 0.6s ease-in-out",
                  backgroundColor: "#eee"
                }}
              />

              {/* Overlay */}
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.6), transparent)"
                }}
              />

              {/* Title */}
              <Typography
                variant="h6"
                sx={{
                  position: "absolute",
                  bottom: 16,
                  left: 16,
                  color: "#fff",
                  fontWeight: 600
                }}
              >
                {cat.title}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
