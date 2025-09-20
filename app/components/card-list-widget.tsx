"use client";

import { Box, Button, CircularProgress, Grid, Typography } from "@mui/material";
import { useCallback, useEffect, useState } from "react";
import CardWidget from "../components/card-widget";
import { useUserStore } from "../store/user-store";
import styles from "./card-list-widget.module.scss";

const NATIONALITIES = ["us", "gb", "ca", "au", "fr", "de", "ir"];

export default function CardListWidget() {
  const { filteredUsers, fetchUsers, loading, error } = useUserStore();
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const [loadMoreError, setLoadMoreError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers({ page: 1, results: 10, nat: NATIONALITIES });
  }, [fetchUsers]);

  const handleLoadMore = useCallback(async () => {
    setLoadMoreLoading(true);
    setLoadMoreError(null);

    const nextPage = Math.floor(filteredUsers.length / 10) + 1;

    try {
      await fetchUsers({
        page: nextPage,
        results: 10,
        nat: NATIONALITIES,
        append: true,
      });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setLoadMoreError(err.message);
      } else {
        setLoadMoreError("Failed to load more users.");
      }
    } finally {
      setLoadMoreLoading(false);
    }
  }, [filteredUsers.length, fetchUsers]);

  if (loading && filteredUsers.length === 0) {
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

  if (error && filteredUsers.length === 0) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography color="error" gutterBottom>
          {error}
        </Typography>
        <Button
          variant="contained"
          onClick={() =>
            fetchUsers({ page: 1, results: 10, nat: NATIONALITIES })
          }
        >
          Retry
        </Button>
      </Box>
    );
  }

  if (!loading && filteredUsers.length === 0) {
    return (
      <Box textAlign="center" mt={4}>
        <Typography>No users found.</Typography>
      </Box>
    );
  }

  return (
    <Box className={styles.cardListWrapper}>
      <Grid container spacing={2}>
        {filteredUsers.map((user, index) => (
          <Grid size={{ xs: 12, sm: 6, lg: 4, xl: 3 }} key={index}>
            <CardWidget user={user} />
          </Grid>
        ))}
      </Grid>

      <Box textAlign="center" mt={3} className={styles.loadMore}>
        {loadMoreError && (
          <Typography color="error" mb={1}>
            {loadMoreError}
          </Typography>
        )}
        <Button
          variant="outlined"
          onClick={handleLoadMore}
          disabled={loadMoreLoading}
          className={styles.loadMoreBtn}
        >
          {loadMoreLoading ? (
            <>
              <CircularProgress size={20} />
              Loading...
            </>
          ) : (
            "Load More"
          )}
        </Button>
      </Box>
    </Box>
  );
}
