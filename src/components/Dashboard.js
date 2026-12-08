import { useEffect, useState } from "react";
import axios from "axios";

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
import WeekStrip from "./WeekStrip";
import { getCompletions } from "../api/habits";

export default function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [completions, setCompletions] = useState([]);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_API_BASE_URL}/habits`)
      .then((response) => {
        setHabits(response.data);
      })
      .catch((error) => {
        console.error("Error loading habits:", error);
      });

    getCompletions()
      .then((response) => {
        setCompletions(response.data);
      })
      .catch((error) => {
        console.error("Error loading completions:", error);
      });
  }, []);

const today = new Date().toLocaleDateString(
  "sv-SE"
);

  const todayDate = new Date().toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
    }
  );

  const completedToday = completions.filter(
    (completion) => completion.completion_date === today
  ).length;

  const totalHabits = habits.length;

  const activeHabits = habits.filter(
    (habit) => habit.status === "active"
  ).length;

  const dailyHabits = habits.filter(
    (habit) => habit.frequency === "daily"
  ).length;

  const weeklyHabits = habits.filter(
    (habit) => habit.frequency === "weekly"
  ).length;

  const todayProgress =
    totalHabits > 0
      ? Math.round((completedToday / totalHabits) * 100)
      : 0;

const calculateStreak = (habitId) => {
  const dates = completions
    .filter(
      (completion) =>
        completion.habit_id === habitId
    )
    .map(
      (completion) =>
        completion.completion_date
    )
    .sort();

  if (dates.length === 0) {
    return 0;
  }

  let streak = 1;

  for (
    let i = dates.length - 1;
    i > 0;
    i--
  ) {
    const current = new Date(dates[i]);
    const previous = new Date(dates[i - 1]);

    const diff =
      (current - previous) /
      (1000 * 60 * 60 * 24);

    if (diff === 1) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};
  
      return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>

      <Typography
        variant="h5"
        color="text.secondary"
        gutterBottom
      >
        Good Morning Harish 👋
      </Typography>

      <Typography
        variant="h3"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Today, {todayDate}
      </Typography>

      <WeekStrip />

      {/* Today's Habits */}

      <Card sx={{ mt: 4 }}>
        <CardContent>

          <Typography
            variant="h5"
            gutterBottom
          >
            Today's Habits
          </Typography>

          <Divider sx={{ mb: 3 }} />

<Grid container spacing={3}>
  {habits.map((habit) => (
    <Grid
      item
      xs={12}
      md={6}
      key={habit.habit_id}
    >
      <HabitCard
        habitId={habit.habit_id}
        title={habit.title}
        frequency={habit.frequency}
        status={habit.status}
        weeklyCompleted={
          completions.filter(
            (completion) =>
              completion.habit_id ===
              habit.habit_id
          ).length
        }
        weeklyTarget={
          habit.frequency === "daily"
            ? 7
            : 1
        }
        streak={calculateStreak(
          habit.habit_id
        )}
        completions={completions}
      />
    </Grid>
  ))}
</Grid>
        </CardContent>
      </Card>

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

          <Typography
            variant="h5"
            gutterBottom
          >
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

          <Typography
            variant="h6"
            sx={{ mt: 2 }}
          >
          🔥 Current Streak: {
  Math.max(
    ...habits.map((habit) =>
      calculateStreak(habit.habit_id)
    ),
    0
  )
} Days

          </Typography>

        </CardContent>
      </Card>

      {/* Statistics */}

      <Grid container spacing={3}>

        <Grid item xs={12} md={3}>
          <StatsCard
            title="Total Habits"
            value={totalHabits}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatsCard
            title="Active Habits"
            value={activeHabits}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatsCard
            title="Completed Today"
            value={completedToday}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatsCard
            title="Weekly Habits"
            value={weeklyHabits}
          />
        </Grid>

      </Grid>

      {/* Summary */}

      <Card sx={{ mt: 4 }}>
        <CardContent>

          <Typography
            variant="h5"
            gutterBottom
          >
            Habit Summary
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Typography sx={{ mb: 2 }}>
            Total Habits: {totalHabits}
          </Typography>

          <Typography sx={{ mb: 2 }}>
            Active Habits: {activeHabits}
          </Typography>

          <Typography sx={{ mb: 2 }}>
            Completed Today: {completedToday}
          </Typography>

          <Typography sx={{ mb: 2 }}>
            Daily Habits: {dailyHabits}
          </Typography>

          <Typography>
            Weekly Habits: {weeklyHabits}
          </Typography>

        </CardContent>
      </Card>

    </Container>
  );
}