


import { Box, Typography, Button, Container } from "@mui/material";
import ShopByCategory from "../components/ShopByCategory";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import CollectionPage from "../pages//CollectionPage";


const slides = [
  {
    image: "/assets/HomeImage/Home1IMG_4250.jpg",
    title: "New Arrivals",
    subtitle:
      "Premium kurtis & designer collections crafted for timeless elegance."
  },
  {
    image: "/assets/HomeImage/Home2Img.jpg",
    title: "Luxury Sarees & Lehengas",
    subtitle:
      "Handpicked silk, cotton & festive sarees made to elevate your presence."
  },
  {
    image: "/assets/HomeImage/HomeImg4.jpg",
    title: "Modern Kurtis",
    subtitle:
      "Contemporary designs blended with traditional craftsmanship."
  }
];

export default function Home() {
  const sliderRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!sliderRef.current) return;

      indexRef.current = (indexRef.current + 1) % slides.length;

      sliderRef.current.scrollTo({
        left: window.innerWidth * indexRef.current,
        behavior: "smooth"
      });
    }, 6000); // slow luxury slide

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Slider */}
      <Box
        ref={sliderRef}
        sx={{
          minHeight: "85vh",
          display: "flex",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          scrollBehavior: "smooth",
          "&::-webkit-scrollbar": { display: "none" }
        }}
      >
        {slides.map((slide, index) => (
          <Box
            key={index}
            sx={{
              minWidth: "100vw",
              height: "85vh",
              backgroundImage: `url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              position: "relative",
              scrollSnapAlign: "start",
              p: "20px"
            }}
          >
            {/* Overlay */}
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.55)"
              }}
            />

            {/* Content */}
            <Container
              sx={{
                position: "relative",
                zIndex: 2,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                color: "#fff"
              }}
            >
              <Typography variant="h3" fontWeight={700}>
                {slide.title}
              </Typography>

              <Typography sx={{ mt: 2, maxWidth: 540 }}>
                {slide.subtitle}
              </Typography>

              <Button
                variant="contained"
                color="secondary"
                size="large"
                sx={{ mt: 4, width: 220 }}
                component={Link}
                to="/collection"
              >
                Explore Collection
              </Button>
            </Container>
          </Box>
        ))}
      </Box>

      {/* Shop By Category BELOW slider */}
      <ShopByCategory />
      <CollectionPage />
    </>
  );
}


