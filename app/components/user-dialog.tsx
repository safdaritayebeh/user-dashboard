import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import LocationPinIcon from "@mui/icons-material/LocationPin";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Slide,
  Stack,
  Typography,
} from "@mui/material";
import { TransitionProps } from "@mui/material/transitions";
import React from "react";
import { User } from "../lib/definitions";
import styles from "./user-dialog.module.scss";

interface Props {
  open: boolean;
  setOpen: (open: boolean) => void;
  user: User;
}

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function UserDialog({ open, setOpen, user }: Props) {
  return (
    <Dialog
      onClose={() => setOpen(false)}
      open={open}
      className={styles.dialogWrapper}
      slots={{
        transition: Transition,
      }}
      keepMounted
    >
      <DialogTitle variant="h2" component="h3">
        More details about user information
      </DialogTitle>
      <Divider />
      <DialogContent>
        <Box className={styles.dialogContent}>
          <Stack direction="row" spacing={1} className={styles.info}>
            <LocalPhoneIcon color="primary" fontSize="small" />
            <Typography variant="body2" className={styles.infoDetails}>
              {user.phone}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} className={styles.info}>
            <LocationPinIcon color="primary" fontSize="small" />
            <Typography variant="body2" className={styles.infoDetails}>
              {user.location.street.number} {user.location.street.name},
              {user.location.city}, {user.location.state},{" "}
              {user.location.postcode},{user.location.country}
            </Typography>
          </Stack>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button className={styles.closeBtn} onClick={() => setOpen(false)}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
