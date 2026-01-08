// ProjectList.jsx
import { Card, CardContent, Typography, Box, Button, Chip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

// Mock icons (you can replace with real SVGs or MUI icons)
const icons = [
  <Box sx={{ color: "#007B55", fontSize: 20 }}>✦</Box>, // API Endpoints
  <Box sx={{ color: "#00A878", fontSize: 20 }}>●</Box>, // Onboarding Flow
  <Box sx={{ color: "#FFC107", fontSize: 20 }}>◆</Box>, // Build Dashboard
  <Box sx={{ color: "#FF9800", fontSize: 20 }}>▲</Box>, // Optimize Page Load
  <Box sx={{ color: "#673AB7", fontSize: 20 }}>●</Box>, // Cross-Browser Testing
];

const projects = [
  { name: "Develop API Endpoints", due: "Nov 26, 2024" },
  { name: "Onboarding Flow", due: "Nov 28, 2024" },
//   { name: "Build Dashboard", due: "Nov 22, 2024" },
//   { name: "Optimize Page Load", due: "Dec 5, 2024" },
//   { name: "Cross-Browser Testing", due: "Dec 6, 2024" },
];

export default function ProjectList() {
  return (
    <Card
      sx={{
        borderRadius: 3,
        minHeight:80,
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        p: 2,
      }}
    >
      {/* Header: Title + New Button */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Project
        </Typography>
        <Button
          variant="outlined"
          size="small"
          startIcon={<AddIcon />}
          sx={{
            borderRadius: 20,
            borderColor: "gray",
            textTransform: "none",
            fontSize: "0.875rem",
          }}
        >
          New
        </Button>
      </Box>

      {/* Project List */}
      {projects.map((project, i) => (
        <Box
          key={i}
          sx={{
            display: "flex",
            alignItems: "flex-start",
            gap: 1.5,
            py: 1.5,
            px: 1,
            borderRadius: 2,
            "&:hover": {
              bgcolor: "action.hover",
            },
          }}
        >
          {/* Icon */}
          <Box sx={{ mt: 0.5 }}>{icons[i]}</Box>

          {/* Text */}
          <Box>
            <Typography variant="body1" fontWeight={500}>
              {project.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Due date: {project.due}
            </Typography>
          </Box>
        </Box>
      ))}
    </Card>
  );
}