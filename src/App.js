import React, { useState } from "react";
import "./App.css";

import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";
import UpdateHabit from "./components/UpdateHabit";
import Dashboard from "./components/Dashboard";

import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Grid,
  Paper,
  Button,
  Collapse,
} from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#9c27b0",
    },
    error: {
      main: "#d32f2f",
    },
    success: {
      main: "#2e7d32",
    },
  },
});

function App() {
  const [showManageHabits, setShowManageHabits] =
    useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1 }}
          >
            Habit Tracker
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>

        {/* Dashboard */}
        <Dashboard />

        {/* Manage Habits Section */}

        <Paper
          elevation={3}
          sx={{
            mt: 4,
            p: 3,
            textAlign: "center",
          }}
        >
          <Typography
            variant="h5"
            gutterBottom
          >
            Manage Habits
          </Typography>

          <Button
            variant="contained"
            onClick={() =>
              setShowManageHabits(
                !showManageHabits
              )
            }
          >
            {showManageHabits
              ? "Hide Management Tools"
              : "⚙️ Manage Habits"}
          </Button>
        </Paper>

        <Collapse in={showManageHabits}>

          <Grid
            container
            spacing={4}
            sx={{ mt: 1 }}
          >

            {/* Add Habit */}

            <Grid item xs={12} md={6}>
              <Paper
                elevation={3}
                sx={{ p: 3 }}
              >
                <Typography
                  variant="h5"
                  color="secondary"
                  gutterBottom
                >
                  Add New Habit
                </Typography>

                <HabitForm />
              </Paper>
            </Grid>

            {/* Search Habit */}

            <Grid item xs={12} md={6}>
              <Paper
                elevation={3}
                sx={{ p: 3 }}
              >
                <Typography
                  variant="h5"
                  color="secondary"
                  gutterBottom
                >
                  Search & Manage Habits
                </Typography>

                <HabitList />
              </Paper>
            </Grid>

            {/* Update Habit */}

            <Grid item xs={12}>
              <Paper
                elevation={3}
                sx={{ p: 3 }}
              >
                <Typography
                  variant="h5"
                  color="secondary"
                  gutterBottom
                >
                  Update Habit Status
                </Typography>

                <UpdateHabit />
              </Paper>
            </Grid>

          </Grid>

        </Collapse>

      </Container>
    </ThemeProvider>
  );
}

export default App;