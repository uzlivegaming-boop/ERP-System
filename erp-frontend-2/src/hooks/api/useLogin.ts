import { Endpoints } from "../../config/endpoints";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import type { ILogin } from "../../types/login.type";

export const useLogin = () => {
  const url = Endpoints.backend_url + Endpoints.auth.login;

  const onLogin = async (data: ILogin) => {
    const response = await axios.post(url, data, {
      withCredentials: true,
    });
    return response.data;
  };

  const { mutateAsync, isPending, isSuccess, error } = useMutation({
    mutationKey: ["login"],
    mutationFn: onLogin,
  });

  return [mutateAsync, isPending, isSuccess, error] as const;
};
