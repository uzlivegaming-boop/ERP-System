import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Endpoints } from "../../config/endpoints";
import type { IEmployee } from "../../types/employee.type";

interface GetMeResponse {
  status: boolean;
  message: string;
  data: IEmployee;
}

export const useGetUser = () => {
  const url = Endpoints.backend_url + Endpoints.auth.me;
  const onGetUser = async () => {
    try {
      return await axios.get<GetMeResponse>(url, {
        withCredentials: true,
      });
    } catch {
      return null;
    }
  };
  const { data, isSuccess } = useQuery({
    queryKey: ["user/me"],
    queryFn: onGetUser,
  });
  return [data, isSuccess] as const;
};
