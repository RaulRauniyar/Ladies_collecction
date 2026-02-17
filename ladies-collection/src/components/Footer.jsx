import { Box, Typography, Stack } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        bgcolor: "#f5f5f5",
        py: 3,
        px: 2,
        textAlign: "center",
        position: "sticky",
        bottom: 0,
        mt: "auto"
      }}
    >
      {/* CONTACT INFO */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        justifyContent="center"
        alignItems="center"
        sx={{ mb: 1 }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <PhoneIcon fontSize="small" />
          <Typography variant="body2">+9779848949006</Typography>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center">
          <EmailIcon fontSize="small" />
          <Typography variant="body2">ladiescltn@gmail.com</Typography>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center">
          <LocationOnIcon fontSize="small" />
          <Typography variant="body2">
            Janakpur Dham, Nepal
          </Typography>
        </Stack>
      </Stack>

      {/* COPYRIGHT */}
      <Typography variant="body2" sx={{ opacity: 0.8 }}>
        © {new Date().getFullYear()} Ladies Collection. All rights reserved.
      </Typography>
    </Box>
  );
}
