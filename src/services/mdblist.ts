import axios from "axios";

const mdbListApi = axios.create({
  baseURL: "https://api.mdblist.com",
  params: { apikey: import.meta.env.VITE_MDBLIST_API_KEY },
});

export default mdbListApi;
