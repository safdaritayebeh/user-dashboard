"use client";

import EmailIcon from "@mui/icons-material/Email";
import PublicIcon from "@mui/icons-material/Public";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { User } from "../lib/definitions";
import styles from "./card-widget.module.scss";

import UserDialog from "./user-dialog";

interface UserCardProps {
  user: User;
}

export default function CardWidget({ user }: UserCardProps) {
  const [open, setOpen] = useState(false);
  return (
    <Box className={styles.cardWrapper}>
      <Card variant="outlined">
        <Stack className={styles.cardHeader}>
          <CardHeader
            avatar={<Avatar alt="Profile" src={user.picture.medium} />}
          />
          <Typography variant="h6" className={styles.infoDetails}>
            {user.name.first} {user.name.last}
          </Typography>
        </Stack>

        <CardContent>
          <Stack direction="row" spacing={1} className={styles.info}>
            <EmailIcon color="primary" fontSize="small" />
            <Typography variant="body2" className={styles.infoDetails}>
              {user.email}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} className={styles.info}>
            <PublicIcon color="primary" fontSize="small" />
            <Typography variant="body2" className={styles.infoDetails}>
              {user.location.country}
            </Typography>
          </Stack>
        </CardContent>
        <Divider />
        <CardActions className={styles.showMore}>
          <Button className={styles.showMoreBtn} onClick={() => setOpen(true)}>
            Show More Details
          </Button>
        </CardActions>
      </Card>
      <UserDialog open={open} setOpen={setOpen} user={user} />
    </Box>
  );
}
