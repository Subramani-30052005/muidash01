import { Card, CardContent, Typography, Button } from "@mui/material";

export default function TimeTracker() {
  return (
    <Card sx={{width: 280, borderRadius: 3, background: "#0f5132", color: "#fff" }}>
      <CardContent>
        <Typography fontWeight="bold">Time Tracker</Typography>
        <Typography variant="h4" sx={{ my: 2 }}>
          01:24:08
        </Typography>
        <Button variant="contained" color="success">
          Pause
        </Button>
      </CardContent>
    </Card>
  );
}
