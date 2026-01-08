// StatCard.jsx
import { Card, Typography } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

export default function StatCard({ 
  title, 
  value, 
  trendText = "Increased from last month", 
  isPrimary = false ,
  className,
}) {
  return (
    <Card
    className={className}
      sx={{
        borderRadius: 3,
        height: 160,
        minWidth: 273,       // ← Add this
    flexShrink: 0,
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: 2,
        background: isPrimary 
          ? "linear-gradient(135deg, #007B55, #005F40)" 
          : "#fff",
        color: isPrimary ? "#fff" : "text.primary",
        transition: "transform 0.2s ease",
        "&:hover": {
          transform: "scale(1.02)",
        },
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="body2" fontWeight={500} color="inherit">
          {title}
        </Typography>
        <TrendingUpIcon
          sx={{
            fontSize: 20,
            color: isPrimary ? "#fff" : "success.main",
          }}
        />
      </div>

      <Typography variant="h3" fontWeight={700} color="inherit">
        {value}
      </Typography>

      <Typography 
        variant="caption" 
        color={isPrimary ? "rgba(255,255,255,0.8)" : "text.secondary"}
      >
        {trendText}
      </Typography>
    </Card>
  );
}