import * as React from "react";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";

function App() {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: 5,
            borderRadius: 4,
            textAlign: "center",
            background: "linear-gradient(135deg, #e0f7fa, #fff)",
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            sx={{ fontWeight: "bold", color: "#1565c0" }}
          >
            Fitness Tracker
          </Typography>

          <Typography variant="h6" color="text.secondary" gutterBottom>
            Track your workouts, diet, and goals every day
          </Typography>

          <Button
            variant="contained"
            color="primary"
            size="large"
            sx={{ mt: 3, borderRadius: 3, px: 4 }}
          >
            Start Workout
          </Button>
        </Paper>
      </Box>
    </Container>
  );
}

export default App;
