"use client";

import {
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./dashboard-drawer.module.scss";

interface DashboardDrawerProps {
  isDesktop: boolean;
  drawerOpen: boolean;
  toggleDrawer: () => void;
}

const sections = ["Users", "Statistics"];

export default function DashboardDrawer({
  isDesktop,
  drawerOpen,
  toggleDrawer,
}: DashboardDrawerProps) {
  const pathname = usePathname();

  return (
    <Drawer
      variant={isDesktop ? "permanent" : "temporary"}
      open={isDesktop ? true : drawerOpen}
      onClose={toggleDrawer}
      ModalProps={{ keepMounted: true }}
      sx={{
        width: "var(--drawer-width)",
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: "var(--drawer-width)",
          boxSizing: "border-box",
        },
      }}
    >
      <div className={styles.drawerContent}>
        <Typography variant="h6" noWrap className={styles.title}>
          Dashboard
        </Typography>
        <Divider />
        <nav>
          <List className={styles.navList}>
            {sections.map((section) => {
              const href = `/dashboard/${section.toLowerCase()}`;
              const isActive = pathname === href;
              return (
                <ListItem
                  key={section}
                  component={Link}
                  href={href}
                  onClick={() => {
                    if (!isDesktop) toggleDrawer();
                  }}
                  className={`${styles.navItem} ${
                    isActive ? styles.active : ""
                  }`}
                >
                  <ListItemText primary={section} />
                </ListItem>
              );
            })}
          </List>
        </nav>
      </div>
    </Drawer>
  );
}
