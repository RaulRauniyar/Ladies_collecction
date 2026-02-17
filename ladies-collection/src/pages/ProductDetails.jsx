import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Chip, Button } from "@mui/material";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch("/data/products.json")
      .then(res => res.json())
      .then(data => {
        const found = data.find(p => p.id == id);
        setProduct(found);
      });
  }, [id]);

  if (!product) return null;

  return (
    <Box p={4}>
      <img src={product.image} width="100%" alt={product.name} />

      <Typography variant="h4" mt={2}>{product.name}</Typography>
      <Typography variant="h6" color="primary">{product.price}</Typography>

      <Box mt={2}>
        {product.sizes.map(size => (
          <Chip key={size} label={size} sx={{ mr: 1 }} />
        ))}
      </Box>

      {product.video && (
        <video controls width="100%" style={{ marginTop: 20 }}>
          <source src={product.video} type="video/mp4" />
        </video>
      )}

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        href="https://wa.me/919XXXXXXXXX"
        target="_blank"
      >
        Chat on WhatsApp
      </Button>
    </Box>
  );
}
