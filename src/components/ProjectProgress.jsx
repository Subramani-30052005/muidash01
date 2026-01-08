// import { Card, CardContent, Typography, Box, CircularProgress } from "@mui/material";

// export default function ProjectProgress() {
//   return (
//     <Card sx={{ borderRadius: 3, textAlign: "center",width: 280,
//                   minHeight:80,height:230 }}>
//       <CardContent>
//         <Typography fontWeight="bold">Project Progress</Typography>

//         <Box sx={{ mt: 3 }}>
//           <CircularProgress
//             variant="determinate"
//             value={41}
//             size={120}
//             thickness={5}
//             color="success"
//           />
//           <Typography variant="h5" sx={{ mt: -8 }}>
//             41%
//           </Typography>
//           <Typography variant="caption">Project Ended</Typography>
//         </Box>
//       </CardContent>
//     </Card>
//   );
// }


// ProjectProgress.jsx
import { Card, CardContent, Typography, Box, CircularProgress } from "@mui/material";

export default function ProjectProgress() {
  // Mock data: you can replace with real values later
  const completed = 41; // %
  const inProgress = 35;
//   const pending = 24;

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        p: 2,
        width: 380,
        minHeight: 180,
        height: "250",
        textAlign: "center",
      }}
    >
      {/* Header */}
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Project Progress
      </Typography>

      {/* Semi-Circular Progress */}
      <Box
        sx={{
          position: "relative",
          display: "inline-block",
          mt: 2,
        }}
      >
        {/* Background Circle (striped for pending) */}
        <CircularProgress
          variant="determinate"
          value={100}
          size={160}
          thickness={5}
          sx={{
            color: "rgba(0,0,0,0.1)",
            transform: "rotate(-90deg)",
          }}
        />

        {/* Completed Segment (Green) */}
        <CircularProgress
          variant="determinate"
          value={completed}
          size={160}
          thickness={5}
          sx={{
            color: "#007B55",
            position: "absolute",
            top: 0,
            left: 0,
            transform: "rotate(-90deg)",
          }}
        />

        {/* In Progress Segment (Darker Green) */}
        <CircularProgress
          variant="determinate"
          value={completed + inProgress}
          size={160}
          thickness={5}
          sx={{
            color: "#005F40",
            position: "absolute",
            top: 0,
            left: 0,
            transform: "rotate(-90deg)",
          }}
        />

        {/* Pending Segment (Striped) — MUI doesn't support striped, so we fake it with a pattern or use CSS */}
        {/* For now, we’ll leave pending as background and show legend */}

        {/* Percentage Text */}
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            {completed}%
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Project Ended
          </Typography>
        </Box>
      </Box>

      {/* Legend */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          mt: 3,
          flexWrap: "wrap",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              bgcolor: "#007B55",
            }}
          />
          <Typography variant="caption">Completed</Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              bgcolor: "#005F40",
            }}
          />
          <Typography variant="caption">In Progress</Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              bgcolor: "transparent",
              border: "2px dashed #9E9E9E",
            }}
          />
          <Typography variant="caption">Pending</Typography>
        </Box>
      </Box>
    </Card>
  );
}