import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  TextField,
  InputAdornment,
  Avatar,
  Badge
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import NotificationsIcon from "@mui/icons-material/Notifications";

export default function Topbar() {
  return (
    <div className="bg-gray-100 rounded-2xl mb-5 p-4">
    <AppBar position="static" elevation={0} color="transparent">
      <Toolbar sx={{ justifyContent: "space-between" }}>

        {/* LEFT: Search Bar */}
        <Box sx={{ borderRadius: 999 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search task"
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{
              backgroundColor: "#fff",
              borderRadius: 2,
            }}
          />
        </Box>

        {/* RIGHT: Icons + Profile */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

          {/* Mail Icon */}
          <IconButton>
            <Badge badgeContent={3} color="success">
              <MailOutlineIcon />
            </Badge>
          </IconButton>

          {/* Notification Icon */}
          <IconButton>
            <Badge badgeContent={5} color="success">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* Avatar + Name + Email */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar src="/avatar.png" alt="User" />

            <Box>
              <Typography variant="subtitle2" fontWeight={600}>
                Totok Michael
              </Typography>
              <Typography variant="caption" color="text.secondary">
                tmichael20@mail.com
              </Typography>
            </Box>
          </Box>

        </Box>
      </Toolbar>
    </AppBar>
    </div>
  );
}
