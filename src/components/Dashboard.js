import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Divider,
} from "@mui/material";

import StatsCard from "./StatsCard";
import HabitCard from "./HabitCard";

export default function Dashboard() {
  const todayProgress = 50;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h3" gutterBottom>
        Habit Tracker
      </Typography>

      <Typography
        variant="h6"
        color="text.secondary"
        gutterBottom
      >
        Good Morning Harish 👋
      </Typography>

      {/* Progress Card */}
      <Card
        sx={{
          mt: 3,
          mb: 4,
          background:
            "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
          color: "white",
        }}
      >
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Today's Progress
          </Typography>

          <LinearProgress
            variant="determinate"
            value={todayProgress}
            sx={{
              height: 12,
              borderRadius: 2,
              mt: 2,
              mb: 2,
              backgroundColor: "#ffffff55",
            }}
          />

          <Typography variant="body1">
            {todayProgress}% Complete
          </Typography>

          <Typography variant="h6" sx={{ mt: 2 }}>
            🔥 Current Streak: 12 Days
          </Typography>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <StatsCard
            title="Active Habits"
            value="5"
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatsCard
            title="Completed Today"
            value="2"
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatsCard
            title="Weekly Progress"
            value="68%"
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatsCard
            title="Current Streak"
            value="12"
          />
        </Grid>
      </Grid>

      {/* Weekly Goals */}
      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            This Week
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Typography sx={{ mb: 2 }}>
            📚 Reading &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 4 / 5
          </Typography>

          <Typography sx={{ mb: 2 }}>
            🚴 Cycling &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 6 / 7
          </Typography>

          <Typography sx={{ mb: 2 }}>
            💪 Workout &nbsp;&nbsp;&nbsp; 3 / 4
          </Typography>

          <Typography>
            🧘 Meditation &nbsp; 5 / 7
          </Typography>
        </CardContent>
      </Card>

      {/* Today's Habits */}
      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Today's Habits
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <HabitCard
            title="🚴 Cycling"
            frequency="Daily"
            status="active"
          />

          <HabitCard
            title="📚 Reading"
            frequency="Daily"
            status="active"
          />

          <HabitCard
            title="💪 Workout"
            frequency="Weekly"
            status="pending"
          />

          <HabitCard
            title="🚶 Walking"
            frequency="Daily"
            status="pending"
          />
        </CardContent>
      </Card>
    </Container>
  );
}