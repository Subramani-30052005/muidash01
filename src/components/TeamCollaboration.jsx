// TeamCollaboration.jsx
import { Card, CardContent, Typography, Box, Chip, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

// Mock avatars
const avatars = [
  "https://i.pravatar.cc/40?img=1", // Alexandra
  "https://i.pravatar.cc/40?img=2", // Edwin
  "https://i.pravatar.cc/40?img=3", // Isaac
  "https://i.pravatar.cc/40?img=4", // David
];

const teamMembers = [
  {
    name: "Alexandra Deff",
    task: "Working on Github Project Repository",
    status: "Completed",
  },
  {
    name: "Edwin Adenike",
    task: "Working on Integrate User Authentication System",
    status: "In Progress",
  },
  {
    name: "Isaac Oluwatimilorun",
    task: "Working on Develop Search and Filter Functionality",
    status: "Pending",
  },
  {
    name: "David Oshodi",
    task: "Working on Responsive Layout for Homepage",
    status: "In Progress",
  },
];

export default function TeamCollaboration() {
  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        p: 2,
        width: 480,
        minHeight: 80,
        height: "auto",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Team Collaboration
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
          Add Member
        </Button>
      </Box>

      {/* Team Members List */}
      {teamMembers.map((member, i) => (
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
          {/* Left Side: Avatar + Name + Task */}
          <Box
            component="img"
            src={avatars[i]}
            alt={member.name}
            sx={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />

          <Box sx={{ flex: 1 }}>
            <Typography variant="body1" fontWeight={500}>
              {member.name}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5 }}>
              {member.task}
            </Typography>
          </Box>

          {/* Right Side: Status Chip */}
          <Chip
            label={member.status}
            size="small"
            sx={{
              backgroundColor:
                member.status === "Completed"
                  ? "#007B55"
                  : member.status === "In Progress"
                  ? "#FF9800"
                  : "#D32F2F",
              color: "white",
              fontWeight: "bold",
              fontSize: "0.75rem",
              borderRadius: 1,
              ml: 1, // Optional: add a little margin left
            }}
          />
        </Box>
      ))}
    </Card>
  );
}