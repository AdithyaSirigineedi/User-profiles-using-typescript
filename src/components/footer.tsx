import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        py: 4,
        px: 5, 
        textAlign: "center",
        bgcolor: "black",
        width: "100%",
        color: "white",
        marginTop: "31%",

      }}
    >
      <Typography variant="body2" sx={{ fontSize: "22px",fontFamily: "Arial, sans-serif"}}>
        © 2025 Profile App. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
