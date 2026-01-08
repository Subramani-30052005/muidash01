import { Box, Typography, Button } from "@mui/material";

export default function DownloadAppCard() {
  return (
    <Box className="mt-auto px-4 pb-4">
      <Box className="bg-linear-to-br from-green-900 to-green-700 rounded-2xl p-4 text-white">
        <Typography className="text-sm font-semibold mb-1">
          Download our
        </Typography>

        <Typography className="text-lg font-bold mb-2">
          Mobile App
        </Typography>

        <Typography className="text-xs text-green-100 mb-4">
          Get easy access anywhere anytime
        </Typography>
 
        <Button
          fullWidth
          variant="contained"
          className="bg-gray text-green-800 font-semibold rounded-2xl"
        >
          Download
        </Button>
      </Box>
    </Box>
  );
}
