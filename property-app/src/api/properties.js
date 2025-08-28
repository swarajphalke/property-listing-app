import { api } from "./client";

export const fetchProperties = async () => {
  const res = await api.get("/properties");
  return res.data;
};

export const createProperty = async (payload) => {
  const res = await api.post("/properties", payload);
  return res.data;
};
