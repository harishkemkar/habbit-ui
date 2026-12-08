import { Box } from "@mui/material";

export default function HabitHeatmap({
  habitId,
  completions,
}) {
  const today = new Date();

  const last7Days = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);

    date.setDate(today.getDate() - i);

    const dateString = date
      .toLocaleDateString("sv-SE");

    const completed = completions.some(
      (completion) =>
        completion.habit_id === habitId &&
        completion.completion_date ===
          dateString
    );

    last7Days.push({
      date: dateString,
      completed,
    });
  }

  return (
    <Box
      sx={{
        display: "flex",
        gap: 1,
        mt: 2,
        mb: 2,
      }}
    >
      {last7Days.map((day) => (
        <Box
          key={day.date}
          sx={{
            width: 18,
            height: 18,
            borderRadius: 1,
            backgroundColor: day.completed
              ? "#2e7d32"
              : "#e0e0e0",
          }}
        />
      ))}
    </Box>
  );
}