import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
} from "@mui/material";

export default function HabitCard({
  title,
  frequency,
  status,
}) {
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

        <Stack direction="row" spacing={1}>
          <Chip
            label={status}
            color={
              status === "active"
                ? "success"
                : "default"
            }
          />
        </Stack>
      </CardContent>
    </Card>
  );
}