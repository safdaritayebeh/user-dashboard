import { Box, Typography } from "@mui/material";
import Link from "next/link";
import styles from "./page.module.scss";

export default function Page() {
  return (
    <Box className={styles.container}>
      <Typography variant="h1" component="h2">
        Click below to go to the dashboard:
      </Typography>
      <Link href="/dashboard" className={styles.link}>
        Go to Dashboard
      </Link>
    </Box>
  );
}
