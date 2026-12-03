import { Card, CardContent, Typography } from "@mui/material";

export default function StatsCard({ title, value }) {
  return (
    <Card elevation={3}>
      <CardContent>
        <Typography
          variant="h4"
          align="center"
          color="primary"
        >
          {value}
        </Typography>

        <Typography
          variant="body1"
          align="center"
          color="text.secondary"
        >
          {title}
        </Typography>
      </CardContent>
    </Card>
  );
}