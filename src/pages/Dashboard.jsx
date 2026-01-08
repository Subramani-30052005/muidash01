import { Box, Grid, Button, Card, CardContent, Typography, Fab,  } from "@mui/material";
import AddIcon from "@mui/icons-material/Add"; 
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import ProjectAnalytics from "../components/ProjectAnalytics";
import ReminderCard from "../components/ReminderCard";
import ProjectList from "../components/ProjectList";
import TeamCollaboration from "../components/TeamCollaboration";
import ProjectProgress from "../components/ProjectProgress";
import TimeTracker from "../components/TimeTracker";

export default function Dashboard() {
  return (
    <div className="">
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
  
  {/* SIDEBAR */}
  <Box sx={{ width: 260 }}>
    <Sidebar />
  </Box>

  {/* MAIN CONTENT */}
  <Box sx={{ flexGrow: 1, p: 3, }}>
    <Topbar />
       <div className="bg-gray-100 rounded-2xl mb-5 p-5">
        {/* Action Buttons */}
        <Box
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    mb: 3,
  }}
>
  <Typography variant="h4" fontWeight={600}>
    Dashboard
  </Typography>

  <Box sx={{ display: "flex", gap: 2 }}>
    <Button
      variant="contained"
      color="success"
      startIcon={<AddIcon />}
      sx={{ borderRadius: 999, px: 3 }}
    >
      Add Project
    </Button>

    <Button
      variant="outlined"
      sx={{ borderRadius: 999, px: 3 }}
    >
      Import Data
    </Button>
  </Box>
</Box>

  <Box
  sx={{
    display: "flex",
    gap: 4,
    flexWrap: "wrap",
    justifyContent: "flex-start",
    mb: 3,
  }}
>
  <StatCard
    title="Total Projects"
    value="24"
    trendText="Increased from last month"
    isPrimary={true}
    sx={{ minWidth: 350, flex: 1 }}
  />
  <StatCard
    title="Ended Projects"
    value="10"
    trendText="Increased from last month"
    sx={{ minWidth: 350, flex: 1 }}
  />
  <StatCard
    title="Running Projects"
    value="12"
    trendText="Increased from last month"
    sx={{ minWidth: 350, flex: 1 }}
  />
  <StatCard
    title="Pending Project"
    value="2"
    trendText="On Discuss"
    sx={{ minWidth: 350, flex: 1 }}
  />
</Box>


        <Grid container spacing={3} mt={1}>
  <Grid item xs={12} md={4}>
    <ProjectAnalytics />
  </Grid>

  <Grid item xs={12} md={4}>
    <ReminderCard />
  </Grid>

  <Grid item xs={12} md={4}>
    <ProjectList />
  </Grid>

  <Grid item xs={12} md={4}>
    <TeamCollaboration />
  </Grid>

  <Grid item xs={12} md={4}>
    <ProjectProgress />
  </Grid>

  <Grid item xs={12} md={4}>
    <TimeTracker />
  </Grid>
</Grid>
</div>
      </Box>
    </Box>
    </div>
  );
}
