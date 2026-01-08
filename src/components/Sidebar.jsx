import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Box
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import TaskIcon from "@mui/icons-material/Task";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import DownloadAppCard from "./DownloadAppCard";


const drawerWidth = 240;

export default function Sidebar() {
  return (
    <Drawer
  variant="permanent"
  sx={{
    width: drawerWidth,
    "& .MuiDrawer-paper": {
      width: drawerWidth,
      boxSizing: "border-box",
    },
  }}
  PaperProps={{
    className: "bg-gray-100 border-r-0 flex flex-col", // 🔥
  }}
>

      {/* PROJECT / APP TITLE */}
      <Box className="px-6 py-5">
        <Typography className="font-bold text-xl text-green-700">
          Donezo
        </Typography>
      </Box>

      {/* MENU */}
      <List className="px-2">
        <ListItem
          button
          className="rounded-lg bg-green-100 text-green-700"
        >
          <ListItemIcon className="text-green-700">
            <DashboardIcon />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>

        <ListItem button className="rounded-lg mt-1">
          <ListItemIcon>
            <TaskIcon />
          </ListItemIcon>
          <ListItemText primary="Tasks" />
        </ListItem>

        <ListItem button className="rounded-lg mt-1">
          <ListItemIcon>
            <CalendarMonthIcon />
          </ListItemIcon>
          <ListItemText primary="Calendar" />
        </ListItem>

        <ListItem button className="rounded-lg mt-1">
          <ListItemIcon>
            <AnalyticsIcon />
          </ListItemIcon>
          <ListItemText primary="Analytics" />
        </ListItem>
      </List>
      <DownloadAppCard/>
    </Drawer>
  );
}
