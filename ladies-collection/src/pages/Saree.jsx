import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Tooltip
} from "@mui/material";

import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import FacebookIcon from "@mui/icons-material/Facebook";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

/* ===================== DATA ===================== */

const festiveItems = [
  {
    id: 1,
    slug: "red-saree",
    title: "Red Saree",
    price: "₹16,999",
    size: "Free Size",
    media: [
      { type: "image", src: "/assets/Categories/Saree/Saree11.JPG" },
      { type: "image", src: "/assets/Categories/Saree/Saree22.JPG" },
      { type: "image", src: "/assets/Categories/Saree/Saree33.JPG" },
      { type: "image", src: "/assets/Categories/Saree/Saree44.JPG" }
    ]
  },
  {
    id: 2,
    slug: "lehenga-rajhastani",
    title: "Lehenga Rajhastani",
    price: "₹24,499",
    size: "S, M, L, XL",
    media: [
      { type: "image", src: "/assets/Categories/Saree/IMG_1848.JPG" },
      { type: "image", src: "/assets/Categories/Saree/IMG_2411.JPEG" },
      { type: "video", src: "/assets/Categories/Saree/IMG_0565.mp4" },
      { type: "video", src: "/assets/Categories/Saree/IMG_2354.MOV" },
    ]
  },
{
    id: 2,
    slug: "lehenga-rajhastani",
    title: "Lehenga Rajhastani",
    price: "₹24,499",
    size: "S, M, L, XL",
    media: [
      { type: "image", src: "/assets/Categories/Saree/Lehenga1.png" },
      { type: "image", src: "/assets/Categories/Saree/Lehenga2.png" },
      { type: "image", src: "/assets/Categories/Saree/Lehenga3.png" },
      { type: "image", src: "/assets/Categories/Saree/Lehenga4.png" },
    ]
  },

];

/* ===================== COMPONENT ===================== */

export default function Saree() {
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeMedia, setActiveMedia] = useState(null);

  /* ---------- MODAL HANDLERS ---------- */

  const handleOpen = (item) => {
    setSelectedItem(item);
    setActiveMedia(item.media[0]);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedItem(null);
    setActiveMedia(null);
  };

  /* ---------- SHARE HELPERS ---------- */

  const getProductLink = () => {
    if (!selectedItem) return "";
    return `${window.location.origin}/product/${selectedItem.slug}`;
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(getProductLink());
    alert("Product link copied!");
  };

  const shareWhatsApp = () => {
    const url = encodeURIComponent(getProductLink());
    const text = encodeURIComponent(`Check this product: ${selectedItem.title}`);
    window.open(`https://wa.me/?text=${text}%20${url}`, "_blank");
  };

  const shareFacebook = () => {
    const url = encodeURIComponent(getProductLink());
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank"
    );
  };

  /* ===================== UI ===================== */

  return (
    <Box sx={{ py: 8, px: 2, backgroundColor: "#fdf8f4" }}>
      <Typography
        variant="h4"
        textAlign="center"
        fontWeight={700}
        mb={4}
        color="#7A0C0C"
      >
        Saree & Lehenga Collection
      </Typography>

      {/* ---------- PRODUCT GRID ---------- */}
      <Grid container spacing={4} justifyContent="center">
        {festiveItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card
              sx={{
                cursor: "pointer",
                transition: "transform 0.3s",
                "&:hover": { transform: "scale(1.04)" }
              }}
              onClick={() => handleOpen(item)}
            >
              <CardMedia
                component="img"
                height="320"
                image={item.media[0].src}
                alt={item.title}
                loading="lazy"
              />
              <CardContent>
                <Typography fontWeight={600}>{item.title}</Typography>
                <Typography color="text.secondary">
                  Price: {item.price}
                </Typography>
                <Typography color="text.secondary">
                  Sizes: {item.size}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ---------- MODAL ---------- */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        {selectedItem && (
          <>
            <DialogTitle>{selectedItem.title}</DialogTitle>
            <DialogContent>
              {/* MAIN MEDIA */}
              <Box sx={{ mb: 2 }}>
                {activeMedia?.type === "image" ? (
                  <Box
                    component="img"
                    src={activeMedia.src}
                    alt={selectedItem.title}
                    sx={{
                      width: "100%",
                      borderRadius: 2,
                      objectFit: "cover"
                    }}
                  />
                ) : (
                  <video
                  key={activeMedia.src }
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    style={{ width: "100%", borderRadius: 8 }}
                  >
                    <source src={activeMedia.src} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                )}
              </Box>

              {/* THUMBNAILS */}
              <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
                {selectedItem.media.map((media, index) => (
                  <Box
                    key={index}
                    onClick={() => setActiveMedia(media)}
                    sx={{
                      width: 80,
                      height: 80,
                      cursor: "pointer",
                      borderRadius: 1,
                      overflow: "hidden",
                      border:
                        activeMedia === media
                          ? "2px solid #7A0C0C"
                          : "1px solid #ccc"
                    }}
                  >
                    {media.type === "image" ? (
                      <img
                        src={media.src}
                        alt=""
                        width="100%"
                        height="100%"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <video
                        src={media.src}
                        muted
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover"
                        }}
                      />
                    )}
                  </Box>
                ))}
              </Box>

              <Typography>Price: {selectedItem.price}</Typography>
              <Typography>Sizes: {selectedItem.size}</Typography>

              {/* ---------- SHARE BUTTONS ---------- */}
              <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
                <Tooltip title="Copy Link">
                  <IconButton onClick={copyLink}>
                    <ContentCopyIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="WhatsApp">
                  <IconButton
                    onClick={shareWhatsApp}
                    sx={{ color: "#25D366" }}
                  >
                    <WhatsAppIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Facebook">
                  <IconButton
                    onClick={shareFacebook}
                    sx={{ color: "#1877F2" }}
                  >
                    <FacebookIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
}
