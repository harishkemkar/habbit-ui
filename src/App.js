import React from "react";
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
  Paper
} from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2"
    },
    secondary: {
      main: "#9c27b0"
    },
    error: {
      main: "#d32f2f"
    },
    success: {
      main: "#2e7d32"
    }
  }
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Habit Tracker
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>

        {/* Dashboard Section */}
        <Dashboard />

        {/* Existing CRUD Functionality */}
        <Grid container spacing={4} sx={{ mt: 2 }}>

          {/* Create Habit */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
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
            <Paper elevation={3} sx={{ p: 3 }}>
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
            <Paper elevation={3} sx={{ p: 3 }}>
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

      </Container>
    </ThemeProvider>
  );
}

export default App;