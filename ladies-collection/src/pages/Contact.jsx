import { Box, Typography, Button, Stack, Link } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import YouTubeIcon from "@mui/icons-material/YouTube";


export default function Contact() {
  const phoneNumber = "+9779848949006";

  return (
    <Box
      sx={{
        minHeight: "100vh",

        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        px: { xs: 2, md: 6 },
        py: 6
      }}
    >
      {/* Heading */}
      <Typography variant="h3" sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}>
        Contact Us
      </Typography>

      {/* Subtitle */}
      <Typography variant="h6" sx={{ mb: 4, textAlign: "center", maxWidth: 600 }}>
        We’d love to hear from you! Reach out via WhatsApp, Instagram, or give us a call.
      </Typography>

      {/* Buttons */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mb: 4 }}
      >

        <Button
          variant="contained"
          sx={{ bgcolor: "#1877F2" }}
          startIcon={<FacebookIcon />}
          href="https://www.facebook.com/share/17nzbhe9gc/"
          target="_blank"
        >
          Facebook
        </Button>
        <Button
          variant="contained"
          startIcon={<WhatsAppIcon />}
          href={`https://wa.me/${phoneNumber}`}
          target="_blank"
          sx={{
            bgcolor: "#25D366",
            color: "#fff",
            "&:hover": { bgcolor: "#1ebe5c" },
            px: 4
          }}
        >
          WhatsApp
        </Button>

        <Button
          variant="contained"
          startIcon={<InstagramIcon />}
          href="https://www.instagram.com/ladies_collection_janakpur_?igsh=MWpoNjA1NndpaGs0bw=="
          target="_blank"
          sx={{
            bgcolor: "#E1306C",
            color: "#fff",
            "&:hover": { bgcolor: "#c1275a" },
            px: 4
          }}
        >
          Instagram
        </Button>

        <Button
          variant="contained"
          startIcon={<PhoneIcon />}
          href={`tel:${phoneNumber}`}
          sx={{
            bgcolor: "#FFD700",
            color: "#8B0000",
            "&:hover": { bgcolor: "#e6c200" },
            px: 4
          }}
        >
          Call Us
        </Button>


        <Button
          variant="contained"
          sx={{ bgcolor: "#000000" }}
          startIcon={<MusicNoteIcon />}
          href="https://www.tiktok.com/@ladiescolectionjanakpur?_r=1&_t=ZS-935avYkGSPo"
          target="_blank"
        >
          TikTok
        </Button>

        <Button
          variant="contained"
          startIcon={<YouTubeIcon />}
          href="https://youtube.com/@ladiescollection98?si=u0dXFRmqRuE42KSM"
          target="_blank"
          sx={{
            bgcolor: "#FF0000",
            color: "#fff",
            "&:hover": { bgcolor: "#cc0000" },
            px: 4
          }}
        >
          YouTube
        </Button>

      </Stack>

      {/* Google Map */}
      <Box
        sx={{
          mt: 4,
          width: { xs: "100%", md: "80%" },
          height: { xs: 300, md: 500 },
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: "0 10px 20px rgba(0,0,0,0.5)"
        }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3563.4376966554546!2d85.92797901082145!3d26.73040517665937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ec3ff8916f1109%3A0x7e6b338367f91e4e!2sLadies%20Collection!5e0!3m2!1sen!2sin!4v1767965036895!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Our Location"
        />
      </Box>
     
    </Box>
  );
}
