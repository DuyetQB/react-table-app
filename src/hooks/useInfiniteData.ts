import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import type { Data } from "../types/data";

const DATA_URL = "https://microsoftedge.github.io/Demos/json-dummy-data/5MB.json";

export function useAllData() {
  return useQuery({
    queryKey: ["dummyData", DATA_URL],
    queryFn: async () => {
      const res = await axios.get(DATA_URL, { responseType: "json" });
      return res.data as Data[];
    },
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
  });
}
