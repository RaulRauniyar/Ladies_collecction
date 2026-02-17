
import { Grid, Container, Typography } from "@mui/material";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";

export default function Collection() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/data/products.json")
      .then(res => res.json())
      .then(data => setProducts(Array.isArray(data) ? data : [data]));
  }, []);

  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h4" textAlign="center" gutterBottom>
        Our Exclusive Collection
      </Typography>

      <Grid container spacing={4} sx={{ mt: 3 }}>
        {products.map(p => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <ProductCard product={p} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

