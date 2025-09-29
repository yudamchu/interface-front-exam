// hooks/useMember.js
import { useQuery } from "@tanstack/react-query";
import { adminService } from "../service/adminService";

export const useMember = () => {
  const memberQuery = useQuery({
    queryKey: ["members"],
    queryFn: adminService.getAll, 
    retry: false,
  });

  return { memberQuery };
};
