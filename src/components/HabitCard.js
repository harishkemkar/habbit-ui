import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Button,
} from "@mui/material";

import { completeHabit } from "../api/habits";

export default function HabitCard({
  habitId,
  title,
  frequency,
  status,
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

  return (
    <Card elevation={3} sx={{ mb: 2 }}>
      <CardContent>

        <Typography variant="h6">
          {title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2 }}
        >
          Frequency: {frequency}
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          sx={{ mb: 2 }}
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
          onClick={handleComplete}
        >
          ✅ Complete Today
        </Button>

      </CardContent>
    </Card>
  );
}