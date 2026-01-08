import { Card, CardContent, Typography, Button } from "@mui/material";

export default function ReminderCard() {
  return (
    <Card sx={{ borderRadius: 3,width: 280,
                  minHeight:80,height:230 }}>
      <CardContent>
        <Typography fontWeight="bold">Reminders</Typography>

        <Typography mt={2} fontWeight="bold">
          Meeting with Arc Company
        </Typography>
        <Typography color="text.secondary">
          Time: 02:00 PM - 04:00 PM
        </Typography>

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 3, borderRadius: 3, background: "#198754" }}
        >
          Start Meeting
        </Button>
      </CardContent>
    </Card>
  );
}
