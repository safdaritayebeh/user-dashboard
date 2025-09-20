import axios from "axios";
import { create } from "zustand";
import { User } from "../lib/definitions";

interface FetchUsersParams {
  page?: number;
  results?: number;
  nat?: string[];
  append?: boolean;
}

interface UserStore {
  users: User[];
  filteredUsers: User[];
  loading: boolean;
  error: string | null;
  fetchUsers: (params?: FetchUsersParams) => Promise<void>;
  filterUsers: (search?: string) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  users: [],
  filteredUsers: [],
  loading: false,
  error: null,

  fetchUsers: async ({
    page = 1,
    results = 10,
    nat = [],
    append = false,
  }: FetchUsersParams = {}) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get("https://randomuser.me/api/", {
        params: {
          page,
          results,
          nat: nat.join(","),
        },
      });

      const data: User[] = res.data.results;

      set((state) => {
        const newUsers = append ? [...state.users, ...data] : data;
        return { users: newUsers, filteredUsers: newUsers };
      });
    } catch {
      set({ error: "Failed to fetch users" });
    } finally {
      set({ loading: false });
    }
  },

  filterUsers: (search = "") => {
    set((state) => {
      const filtered = state.users.filter(
        (u) =>
          `${u.name.first} ${u.name.last}`
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      );
      return { filteredUsers: filtered };
    });
  },
}));
