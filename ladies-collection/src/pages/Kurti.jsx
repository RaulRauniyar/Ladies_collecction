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
    slug: "red-kurti",
    title: "Red Kurti",
    price: "₹3,999",
    size: "S, M, L, XL",
    media: [
      { type: "image", src: "/assets/Categories/Kurti/kurti-image1.jpeg" },
      { type: "image", src: "/assets/Categories/Kurti/kurti-image2.jpeg" },
      { type: "image", src: "/assets/Categories/Kurti/kurti-image3.jpeg" },
      { type: "image", src: "/assets/Categories/Kurti/kurti-image4.jpeg" }

    ]
  },
  {
    id: 2,
    slug: "Maroon-kurti",
    title: "Maroon Kurti",
    price: "₹4,499",
    size: "S, M, L, XL",
    media: [
      { type: "image", src: "/assets/Categories/Kurti/kurti-image5.jpeg" },
      { type: "image", src: "/assets/Categories/Kurti/kurti-image6.jpeg" },
      { type: "image", src: "/assets/Categories/Kurti/kurti-image7.jpeg" },
      { type: "image", src: "/assets/Categories/Kurti/kurti-image8.jpeg" },

    ]
  },
  {
    id: 3,
    slug: "Maroon-kurti",
    title: "Maroon Kurti",
    price: "₹4,599",
    size: "S, M, L, XL",
    media: [
      { type: "image", src: "/assets/Categories/Kurti/kurti-image27.jpeg" },
      { type: "image", src: "/assets/Categories/Kurti/kurti-image26.jpeg" },
      { type: "image", src: "/assets/Categories/Kurti/kurti-image22.jpeg" },
      { type: "image", src: "/assets/Categories/Kurti/kurti-image19.jpeg" },

    ]
  },
  {
    id: 4,
    slug: "white-kurti",
    title: "White Kurti",
    price: "₹4,799",
    size: "S, M, L, XL",
    media: [
      { type: "image", src: "/assets/Categories/Kurti/kurti-image30.jpeg" },

    ]
  },
  {
    id: 5,
    slug: "blue-kurti",
    title: "Blue Kurti",
    price: "₹5,799",
    size: "S, M, L, XL",
    media: [
      { type: "image", src: "/assets/Categories/Kurti/kurti-image31.jpeg" },

    ]
  }
];

/* ===================== COMPONENT ===================== */

export default function Kurti() {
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
    return `${window.location.origin}/kurti/${selectedItem.slug}`;
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(getProductLink());
    alert("Product link copied!");
  };

  const shareWhatsApp = () => {
    const url = encodeURIComponent(getProductLink());
    const text = encodeURIComponent(`Check this Kurti: ${selectedItem.title}`);
    window.open(`https://wa.me/?text=${text}%20${url}`, "_blank");
  };

  const shareFacebook = () => {
    const url = encodeURIComponent(getProductLink());
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank"
    );
  };

  const shareTikTok = async () => {
    await copyLink();
    alert("TikTok does not support direct sharing. Link copied!");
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
        Kurti Collection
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
              {/* MAIN IMAGE */}
              <Box sx={{ mb: 2 }}>
                <Box
                  component="img"
                  src={activeMedia?.src}
                  sx={{
                    width: "100%",
                    borderRadius: 2,
                    objectFit: "cover"
                  }}
                />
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
                    <img
                      src={media.src}
                      width="100%"
                      height="100%"
                      style={{ objectFit: "cover" }}
                    />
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
