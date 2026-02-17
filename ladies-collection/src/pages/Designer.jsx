import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Tooltip
} from "@mui/material";

import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import FacebookIcon from "@mui/icons-material/Facebook";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

/* ---------------- DATA ---------------- */

const festiveItems = [
  {
    id: 1,
    slug: "lehenga-red",
    title: "Lehenga",
    image: "/assets/Categories/Designer/Lehenga4.png",
    price: "₹24,900",
    size: "S, M, L, XL"
  },
  {
    id: 2,
    slug: "lehenga-designer",
    title: "Lehenga",
    image: "/assets/Categories/Designer/kurti2 copy.jpg",
    price: "₹28,999",
    size: "S, M, L, XL"
  },
  {
    id: 3,
    slug: "green-designer-kurti",
    title: "Green Designer Kurti",
    image: "/assets/Categories/Designer/IMG_1848.JPG",
    price: "₹27,999",
    size: "S, M, L, XL"
  }
];

/* ---------------- COMPONENT ---------------- */

export default function Designer() {
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});

  /* ---------- HANDLERS ---------- */

  const handleOpen = (item) => {
    setSelectedItem(item);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedItem(null);
  };

  /* ---------- LINK HELPERS ---------- */

  const getProductLink = () => {
    if (!selectedItem) return "";
    return `${window.location.origin}/designer/${selectedItem.slug}`;
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(getProductLink());
    alert("Product link copied!");
  };

  const shareSocial = (platform) => {
    const url = encodeURIComponent(getProductLink());
    const text = encodeURIComponent(
      `Check this designer wear: ${selectedItem.title}`
    );

    const links = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      whatsapp: `https://api.whatsapp.com/send?text=${text}%20${url}`
    };

    window.open(links[platform], "_blank");
  };

  /* ---------------- UI ---------------- */

  return (
    <Box sx={{ py: 8, px: 2, backgroundColor: "#fdf8f4" }}>
      <Typography
        variant="h4"
        textAlign="center"
        fontWeight={700}
        mb={4}
        color="#7A0C0C"
      >
        New Designer Collection
      </Typography>

      {/* -------- PRODUCT GRID -------- */}
      <Grid container spacing={4} justifyContent="center">
        {festiveItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card
              onClick={() => handleOpen(item)}
              sx={{
                cursor: "pointer",
                overflow: "hidden",
                transition: "all 0.4s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 8
                }
              }}
            >
              <CardMedia
                component="img"
                height="300"
                image={item.image}
                alt={item.title}
                loading="lazy"
                onLoad={() =>
                  setLoadedImages((prev) => ({
                    ...prev,
                    [item.id]: true
                  }))
                }
                sx={{
                  objectFit: "cover",
                  opacity: loadedImages[item.id] ? 1 : 0,
                  transition: "opacity 0.6s ease-in-out",
                  backgroundColor: "#eee"
                }}
              />

              <CardContent>
                <Typography variant="h6" fontWeight={600}>
                  {item.title}
                </Typography>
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

      {/* -------- MODAL -------- */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        {selectedItem && (
          <>
            <DialogTitle>{selectedItem.title}</DialogTitle>
            <DialogContent>
              <Box
                component="img"
                src={selectedItem.image}
                alt={selectedItem.title}
                loading="lazy"
                sx={{
                  width: "100%",
                  borderRadius: 2,
                  mb: 2
                }}
              />

              <Typography variant="h6">
                Price: {selectedItem.price}
              </Typography>
              <Typography>Sizes: {selectedItem.size}</Typography>

              {/* -------- SHARE BUTTONS -------- */}
              <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
                <Tooltip title="Copy link">
                  <IconButton onClick={copyLink}>
                    <ContentCopyIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Facebook">
                  <IconButton
                    onClick={() => shareSocial("facebook")}
                    sx={{ color: "#3b5998" }}
                  >
                    <FacebookIcon />
                  </IconButton>
                </Tooltip>

                
                <Tooltip title="WhatsApp">
                  <IconButton
                    onClick={() => shareSocial("whatsapp")}
                    sx={{ color: "#25D366" }}
                  >
                    <WhatsAppIcon />
                  </IconButton>
                </Tooltip>
              </Box>

              <Button
                variant="contained"
                sx={{ mt: 3 }}
                onClick={handleClose}
              >
                Close
              </Button>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
}
