import { useParams } from "react-router-dom";
import { Container, Typography, Box } from "@mui/material";
import { useEffect, useState } from "react";

export default function CollectionCardDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  console.log("product", product);
  

  useEffect(() => {
    fetch("/data/products.json")
      .then(res => res.json())
      .then(data => {
        const found = data.find(p => p.id === Number(id));
        setProduct(found);
      });
  }, [id]);

  if (!product) return null;

  return (
    <Container sx={{ py: 6 }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 4
        }}
      >
        {/* ✅ SINGLE IMAGE */}
        <Box>
          <img
            src={product.images?.[0]}
            alt={product.name}
            style={{
              width: "100%",
              borderRadius: "20px",
              objectFit: "cover"
            }}
          />
        </Box>

        {/* DETAILS */}
        <Box>
          <Typography variant="h4" fontWeight={700}>
            {product.name}
          </Typography>

          <Typography
            variant="h5"
            sx={{ mt: 2, color: "#7A0C0C", fontWeight: 700 }}
          >
            ₹ {product.price}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Available Sizes: {product.sizes.join(", ")}
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}
