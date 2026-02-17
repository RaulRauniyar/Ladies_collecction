import { useState } from "react";
import { Card, CardContent, Typography, Box, Dialog, DialogContent, IconButton } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules"; // ✅ fix for Vite
import CloseIcon from "@mui/icons-material/Close";


export default function ProductCard({ product }) {
  const [loaded, setLoaded] = useState({});
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleOpen = (index) => {
    setActiveIndex(index);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  return (
    <>
      <Card
        sx={{
          overflow: "hidden",
          borderRadius: "16px 16px 0 0",
          transition: "0.4s ease",
          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: 8
          }
        }}
      >
        {/* IMAGE SLIDER */}
        <Swiper
          loop
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          modules={[Navigation, Pagination]} // ✅ pass modules here
        >
          {(product.images || []).map((img, i) => (
            <SwiperSlide key={i}>
              <Box
                component="img"
                src={img}
                alt={product.name}
                loading="lazy"
                onLoad={() => setLoaded(prev => ({ ...prev, [i]: true }))}
                onClick={() => handleOpen(i)}
                sx={{
                  height: 340,
                  width: "100%",
                  objectFit: "cover",
                  opacity: loaded[i] ? 1 : 0,
                  transition: "opacity 0.6s ease-in-out",
                  cursor: "pointer",
                  backgroundColor: "#f2f2f2"
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* CONTENT */}
        <CardContent>
          <Typography fontWeight={600}>{product.name}</Typography>
          <Typography color="primary" fontWeight={700}>
            ₹ {product.price}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Sizes: {product.sizes?.join(", ")}
          </Typography>
        </CardContent>
      </Card>

      {/* MODAL / POPUP */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <IconButton
          onClick={handleClose}
          sx={{ position: "absolute", right: 8, top: 8, zIndex: 10 }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent>
          <Swiper
            initialSlide={activeIndex}
            loop
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            modules={[Navigation, Pagination]} // ✅ pass modules here too
          >
            {product.images.map((img, i) => (
              <SwiperSlide key={i}>
                <Box
                  component="img"
                  src={img}
                  alt={product.name}
                  loading="lazy"
                  sx={{
                    width: "100%",
                    maxHeight: "80vh",
                    objectFit: "contain",
                    backgroundColor: "#f2f2f2"
                  }}
                />
              </SwiperSlide>
            ))}

            {product.video && (
              <SwiperSlide>
                <Box
                  component="video"
                  controls
                  src={product.video}
                  sx={{
                    width: "100%",
                    maxHeight: "80vh",
                    backgroundColor: "#000"
                  }}
                />
              </SwiperSlide>
            )}
          </Swiper>
        </DialogContent>
      </Dialog>
    </>
  );
}
