import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  initiateLetter,
  verifySendLetter,
  getLetterHistory,
  resendLetter,
  getSignature,
  type InitiateLetterInput,
  type VerifySendInput,
} from "@/serverActions/hrLetterActions";
import { HrLetterService, type PreviewLetterInput } from "@/services/hrLetterService";
import { notify } from "@/lib/notify";

// Client-side — PDF blob can't serialize through createServerFn (SuperJSON)
export const usePreviewLetter = () => {
  return useMutation({
    mutationFn: (payload: PreviewLetterInput) =>
      HrLetterService.previewLetter(payload),
    onSuccess: (blobUrl) => {
      window.open(blobUrl, "_blank");
      setTimeout(() => URL.revokeObjectURL(blobUrl), 30_000);
    },
    onError: (err: any) =>
      notify.error(
        err?.response?.data?.message || "Failed to generate preview",
      ),
  });
};

export const useGetSignature = () => {
  const fetchSignature = useServerFn(getSignature);
  return useQuery({
    queryKey: ["hr-letters-signature"],
    queryFn: () => fetchSignature(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

// Client-side — File binary can't go through serverFn serialization
export const useUploadSignature = () => {
  return useMutation({
    mutationFn: (file: File) => HrLetterService.uploadSignature(file),
    onSuccess: () => notify.success("Signature uploaded successfully"),
    onError: (err: any) =>
      notify.error(err?.response?.data?.message || "Signature upload failed"),
  });
};

export const useInitiateLetter = () => {
  const initiateFn = useServerFn(initiateLetter);
  return useMutation({
    mutationFn: (payload: InitiateLetterInput) =>
      initiateFn({ data: payload }),
    onSuccess: () =>
      notify.success("OTP sent — check the configured email inbox"),
    onError: (err: any) =>
      notify.error(err?.message || "Failed to initiate letter"),
  });
};

export const useVerifyAndSendLetter = () => {
  const queryClient = useQueryClient();
  const verifySendFn = useServerFn(verifySendLetter);
  return useMutation({
    mutationFn: (payload: VerifySendInput) =>
      verifySendFn({ data: payload }),
    onSuccess: () => {
      notify.success("Letter verified and sent to employee successfully");
      queryClient.invalidateQueries({ queryKey: ["hr-letters-history"] });
    },
    onError: (err: any) =>
      notify.error(err?.message || "OTP verification failed"),
  });
};

export const useLetterHistory = (employeeId?: number) => {
  const fetchHistory = useServerFn(getLetterHistory);
  return useQuery({
    queryKey: ["hr-letters-history", employeeId],
    queryFn: () => fetchHistory({ data: { employeeId } }),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useResendLetter = () => {
  const queryClient = useQueryClient();
  const resendFn = useServerFn(resendLetter);
  return useMutation({
    mutationFn: (id: number) => resendFn({ data: { id } }),
    onSuccess: () => {
      notify.success("Letter resent to employee successfully");
      queryClient.invalidateQueries({ queryKey: ["hr-letters-history"] });
    },
    onError: (err: any) =>
      notify.error(err?.message || "Failed to resend letter"),
  });
};

// Client-side — DELETE method not supported by createServerFn
export const useDeleteLetter = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => HrLetterService.deleteLetter(id),
    onSuccess: () => {
      notify.success("Letter record deleted");
      queryClient.invalidateQueries({ queryKey: ["hr-letters-history"] });
    },
    onError: (err: any) =>
      notify.error(err?.response?.data?.message || "Failed to delete letter"),
  });
};
