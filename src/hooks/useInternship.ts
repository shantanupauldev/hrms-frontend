import { useMutation, useQuery } from "@tanstack/react-query";
import { notify } from "@/lib/notify";
import { InternshipService } from "@/services/nternshipService";
import { useServerFn } from "@tanstack/react-start";
import { getAlltemplate } from "@/serverActions/templateActions";

export const useSendInternshipCertificate = () => {
  return useMutation({
    mutationFn: (empid: string | number) => InternshipService.sendCertificate(empid),
    onSuccess: () => {
      notify.success("Certificate has been dispatched to employee email");
    },
    onError: (error: any) => {
      notify.error(
        error?.response?.data?.message || "Failed to send certificate email"
      );
    },
  });
};

export const useGetalltemplate = () => {
  const fetchtemplate = useServerFn(getAlltemplate);
  return useQuery({
    queryKey: ["template-list"],
    queryFn: () => fetchtemplate(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

