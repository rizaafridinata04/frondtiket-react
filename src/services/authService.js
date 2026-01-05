import axios from "./axiosInstance";

export const loginUser = async (username, password) => {
  const response = await axios.post("/auth/login", {
    username,
    password,
  });
  return response.data;
};
