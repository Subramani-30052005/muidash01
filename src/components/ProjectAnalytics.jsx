import { Card, CardContent, Typography, Box } from "@mui/material";

export default function ProjectAnalytics() {
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  const heights = [40, 80, 65, 90, 50, 60, 45];

  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography fontWeight="bold">Project Analytics</Typography>

        <Box sx={{ display: "flex", alignItems: "flex-end", gap: 2, mt: 3 }}>
          {days.map((day, i) => (
            <Box key={i} sx={{ textAlign: "center" }}>
              <Box
                sx={{
                  width: 65,
                  minHeight:110,
                  height: heights[i],
                  borderRadius: 2,
                  backgroundColor: i === 3 ? "#0f5132" : "#198754",
                  mb: 1,
                }}
              />
              <Typography variant="caption">{day}</Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
