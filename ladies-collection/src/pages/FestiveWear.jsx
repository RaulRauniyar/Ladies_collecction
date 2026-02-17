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

const festiveItems = [
  {
    id: 1,
    title: "Red Saree",
    image: "/assets/Categories/Festive/Saree1.JPG",
    price: "₹16,500",
    size: "S, M, L, XL",
    
  },
  {
    id: 2,
    title: "Saree",
    image: "/assets/Categories/Festive/Saree2.JPG",
    price: "₹16,999",
    size: "S,M, L, XL",
   
  },
  {
    id: 3,
    title: "Lehenga",
    image: "/assets/Categories/Festive/Festive2.jpg",
    price: "₹22,499",
    size: "S, M, L, XL",
   
  },
  {
    id: 4,
    title: "Lehenga",
    image: "/assets/Categories/Festive/Festive3.jpg",
    price: "₹22,499",
    size: "S, M, L, XL",
  }
];

export default function FestiveWear() {
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});

  const handleOpen = (item) => {
    setSelectedItem(item);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedItem(null);
  };

  const copyLink = () => {
    if (selectedItem) {
      navigator.clipboard.writeText(selectedItem.link);
      alert("Link copied to clipboard!");
    }
  };

  const shareSocial = (platform) => {
    if (!selectedItem) return;
    const url = encodeURIComponent(selectedItem.link);
    const text = encodeURIComponent(`Check this festive wear: ${selectedItem.title}`);
    let shareUrl = "";

    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
     
      case "whatsapp":
        shareUrl = `https://api.whatsapp.com/send?text=${text}%20${url}`;
        break;
      default:
        break;
    }

    window.open(shareUrl, "_blank");
  };

  return (
    <Box sx={{ py: 8, px: 2, backgroundColor: "#fdf8f4" }}>
      <Typography
        variant="h4"
        textAlign="center"
        fontWeight={700}
        mb={4}
        color="#7A0C0C"
      >
        Festive Wear Collection
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {festiveItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card
              sx={{
                cursor: "pointer",
                transition: "transform 0.3s",
                "&:hover": { transform: "scale(1.05)" }
              }}
              onClick={() => handleOpen(item)}
            >
              <CardMedia
                component="img"
                height="300"
                image={item.image}
                alt={item.title}
                loading="lazy" // ✅ lazy loading
                onLoad={() =>
                  setLoadedImages((prev) => ({ ...prev, [item.id]: true }))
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
                <Typography color="text.secondary">Price: {item.price}</Typography>
                <Typography color="text.secondary">Sizes: {item.size}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Modal / Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        {selectedItem && (
          <>
            <DialogTitle>{selectedItem.title}</DialogTitle>
            <DialogContent>
              <Box
                component="img"
                src={selectedItem.image}
                alt={selectedItem.title}
                loading="lazy" // ✅ lazy loading in modal too
                sx={{
                  width: "100%",
                  borderRadius: 2,
                  mb: 2
                }}
              />
              <Typography variant="h6">Price: {selectedItem.price}</Typography>
              <Typography variant="body1">Sizes: {selectedItem.size}</Typography>

              {/* Share buttons */}
              <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
                <Tooltip title="Copy Link">
                  <IconButton onClick={copyLink} color="primary">
                    <ContentCopyIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Facebook">
                  <IconButton onClick={() => shareSocial("facebook")} sx={{ color: "#3b5998" }}>
                    <FacebookIcon />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="WhatsApp">
                  <IconButton onClick={() => shareSocial("whatsapp")} sx={{ color: "#25D366" }}>
                    <WhatsAppIcon />
                  </IconButton>
                </Tooltip>
              </Box>

              <Button
                variant="contained"
                color="secondary"
                sx={{ mt: 2 }}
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
