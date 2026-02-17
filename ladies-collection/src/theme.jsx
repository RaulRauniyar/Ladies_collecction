// src/theme.js
// src/theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#7A0C0C" },    // Royal Red
    secondary: { main: "#D4AF37" },  // Gold
    background: {
      default: "#FFF9F3"
    }
  },
  typography: {
    fontFamily: "Poppins, sans-serif",
    h3: { fontWeight: 700 },
    h4: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 }
  },
  shape: {
    borderRadius: 12
  }
});

export default theme;

