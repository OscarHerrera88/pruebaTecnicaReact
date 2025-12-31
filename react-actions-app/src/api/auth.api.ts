import axios from "axios";

const AUTH_URL =
  "https://dev.apinetbo.bekindnetwork.com/api/Authentication/Login";

export interface LoginPayload {
  UserName: string;
  Password: string;
}

export const loginApi = async (payload: LoginPayload) => {
  const response = await axios.post(AUTH_URL, payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.data;
};
