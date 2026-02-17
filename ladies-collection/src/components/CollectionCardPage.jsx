import {
  Card,
  CardMedia,
  CardContent,
  Typography
} from "@mui/material";
import { Link } from "react-router-dom";

export default function CollectionCardPage({ product }) {
  return (
    <Card
      component={Link}
      to="/collection"
      sx={{
        textDecoration: "none",
        borderRadius: "16px 16px 0 0",
        overflow: "hidden",
        boxShadow: 4,
        transition: "all 0.4s ease",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: 8
        }
      }}
    >
      {/* ✅ LAZY LOADED IMAGE */}
      <CardMedia
        component="img"
        height="320"
        image={product.images?.[0]}
        alt={product.name}
        loading="lazy"   // ⭐ THIS IS THE KEY
        sx={{ objectFit: "cover" }}
      />

      <CardContent>
        <Typography variant="h6" fontWeight={600}>
          {product.name}
        </Typography>

        <Typography sx={{ color: "#7A0C0C", mt: 1, fontWeight: 600 }}>
          ₹ {product.price}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Sizes: {product.sizes?.join(", ")}
        </Typography>
      </CardContent>
    </Card>
  );
}
