import { create } from "zustand";
import type { IEmployee } from "../types/employee.type";

interface IUserStore {
  user: IEmployee | null;
  setUser: (data: IEmployee) => any;
}

export const useUserStore = create<IUserStore>((set) => {
  return {
    user: null,
    setUser: (data) => {
      set((prevState) => ({
        ...prevState,
        user: data,
      }));
    },
  };
});
