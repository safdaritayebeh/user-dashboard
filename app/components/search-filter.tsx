"use client";

import {
  Box,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";
import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { useUserStore } from "../store/user-store";
import styles from "./search-filter.module.scss";

const countryNatMap: Record<string, string> = {
  "United States": "us",
  "United Kingdom": "gb",
  France: "fr",
  Germany: "de",
  Canada: "ca",
  Australia: "au",
  Iran: "ir",
};

export default function SearchFilter() {
  const { fetchUsers, filterUsers } = useUserStore();
  const [search, setSearch] = useState<string>("");
  const [country, setCountry] = useState<string>("");

  const [debouncedSearch] = useDebounce(search, 500);

  useEffect(() => {
    filterUsers(debouncedSearch);
  }, [debouncedSearch, filterUsers]);

  useEffect(() => {
    if (country === "") {
      fetchUsers({ results: 10 });
    } else {
      const natCode = countryNatMap[country];
      fetchUsers({ results: 10, nat: natCode ? [natCode] : [] });
    }
  }, [country, fetchUsers]);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value),
    []
  );

  const handleCountryChange = useCallback(
    (e: SelectChangeEvent<string>) => setCountry(e.target.value),
    []
  );

  return (
    <Box className={styles.searchFilter}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            label="Search by name or email"
            variant="outlined"
            value={search}
            onChange={handleSearchChange}
            fullWidth
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl
            variant="outlined"
            className={styles.filterControl}
            fullWidth
          >
            <InputLabel>Filter by Country</InputLabel>
            <Select
              value={country}
              onChange={handleCountryChange}
              label="Filter by Country"
            >
              <MenuItem value="">All</MenuItem>
              {Object.keys(countryNatMap).map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );
}
