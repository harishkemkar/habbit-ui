import HabitHeatmap from "./HabitHeatmap";

import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Button,
  LinearProgress,
} from "@mui/material";

import { completeHabit } from "../api/habits";

export default function HabitCard({
  habitId,
  title,
  frequency,
  status,
  weeklyCompleted = 0,
  weeklyTarget = 7,
  streak = 0,
  completions = [],
}) {
  const handleComplete = async () => {
    const today = new Date()
      .toISOString()
      .split("T")[0];

    try {
      await completeHabit({
        habit_id: habitId,
        completion_date: today,
      });

      alert(`${title} completed for today! 🎉`);
    } catch (error) {
      console.error(error);

      alert("Failed to mark habit as completed");
    }
  };

  const progress = Math.round(
    (weeklyCompleted / weeklyTarget) * 100
  );

  return (
    <Card
      elevation={3}
      sx={{
        mb: 3,
        borderRadius: 3,
      }}
    >
      <CardContent>

        <Typography
          variant="h6"
          fontWeight="bold"
        >
          {title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          Frequency: {frequency}
        </Typography>

<Typography
  variant="body2"
  color="warning.main"
  sx={{
    mt: 1,
    fontWeight: "bold",
  }}
>
  🔥 Streak: {streak} Days
  <HabitHeatmap
  habitId={habitId}
  completions={completions}
/>
</Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 2,
            mb: 1,
          }}
        >
          Weekly Progress
        </Typography>

        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 8,
            borderRadius: 5,
            mb: 1,
          }}
        />

        <Typography
          variant="caption"
          color="text.secondary"
        >
          {weeklyCompleted} / {weeklyTarget} completed this week
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          sx={{
            mt: 2,
            mb: 2,
          }}
        >
          <Chip
            label={status}
            color={
              status === "active"
                ? "success"
                : "default"
            }
          />
        </Stack>

        <Button
          variant="contained"
          color="success"
          fullWidth
          onClick={handleComplete}
        >
          ✅ Complete Today
        </Button>

      </CardContent>
    </Card>
  );
}