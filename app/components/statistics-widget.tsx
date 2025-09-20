"use client";

import { Box, CircularProgress, Grid, Typography } from "@mui/material";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { useEffect, useMemo, useRef } from "react";
import { Bar, Pie } from "react-chartjs-2";
import { useUserStore } from "../store/user-store";
import styles from "./statistics-widget.module.scss";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function StatisticsWidget() {
  const { filteredUsers, fetchUsers, loading, error } = useUserStore();
  const pieRef = useRef<ChartJS<"pie", number[], string> | null>(null);
  const barRef = useRef<ChartJS<"bar", number[], string> | null>(null);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    const handleResize = () => {
      pieRef.current?.resize();
      barRef.current?.resize();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const countryCounts = useMemo(() => {
    const countries = filteredUsers.map((u) => u.location.country);
    return Object.fromEntries(
      Array.from(new Set(countries)).map((c) => [
        c,
        countries.filter((x) => x === c).length,
      ])
    );
  }, [filteredUsers]);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight={200}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  if (!filteredUsers.length) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography>No users available</Typography>
      </Box>
    );
  }

  const data = {
    labels: Object.keys(countryCounts),
    datasets: [
      {
        data: Object.values(countryCounts),
        backgroundColor: [
          "#1976d2",
          "#ff6f61",
          "#ffcd56",
          "#4bc0c0",
          "#9966ff",
          "#ff9f40",
          "#c9cbcf",
        ],
        borderWidth: 1,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
      tooltip: {
        enabled: true,
      },
    },
    layout: {
      padding: 12,
    },
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
    },
    layout: {
      padding: 12,
    },
  };

  return (
    <Box className={styles.statisticsWrapper}>
      <Typography variant="h6" component="h6" gutterBottom textAlign="center">
        Total Users: {filteredUsers.length}
      </Typography>

      <Grid container spacing={2} alignItems="stretch">
        <Grid size={{ xs: 12, md: 6 }}>
          <Box height={{ xs: 300, md: 400 }}>
            <Pie ref={pieRef} data={data} options={pieOptions} />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Box height={{ xs: 300, md: 400 }}>
            <Bar ref={barRef} data={data} options={barOptions} />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
