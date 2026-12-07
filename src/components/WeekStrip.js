import { Box, Typography } from "@mui/material";

export default function WeekStrip() {
  const today = new Date();

  const days = [];

  for (let i = -3; i <= 3; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    days.push({
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      date: date.getDate(),
      isToday: i === 0,
    });
  }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        gap: 1,
        mb: 4,
        mt: 2,
      }}
    >
      {days.map((d) => (
        <Box
          key={`${d.day}-${d.date}`}
          sx={{
            textAlign: "center",
            flex: 1,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            {d.day}
          </Typography>

          <Box
            sx={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              margin: "auto",
              mt: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: d.isToday
                ? "2px solid #1976d2"
                : "1px solid #ddd",
              backgroundColor: d.isToday
                ? "#1976d2"
                : "#fff",
              color: d.isToday
                ? "#fff"
                : "#000",
              fontWeight: "bold",
            }}
          >
            {d.date}
          </Box>
        </Box>
      ))}
    </Box>
  );
}