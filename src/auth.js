import api from "./main";

export async function login(values) {
  const res = await api.post("/auth", values);
  return res.data;
}

export async function register(values) {
  const res = await api.post("/register", values);
  return res.data;
}
