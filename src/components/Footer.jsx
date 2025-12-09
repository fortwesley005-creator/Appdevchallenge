import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        width: "100%",
        textAlign: "center",
        padding: 2,
        marginTop: 4,
        borderTop: "White",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} wesley fortuna
      </Typography>
    </Box>
  );
};

export default Footer;
