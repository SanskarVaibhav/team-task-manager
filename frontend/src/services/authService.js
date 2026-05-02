import API from "./api";

export const registerUser = (data) => API.post("/auth/register", data);

export const loginUser = async (data) => {
  const res = await API.post("/auth/login", data);

  // Save token
  localStorage.setItem("user", JSON.stringify(res.data));

  return res;
};