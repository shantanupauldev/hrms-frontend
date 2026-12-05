import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/lib/notify";
import {
    deleteDocument,
    deleteMyDocument,
    getAllMyDocuments,
    getMyDocuments,
    reviewDocument,
    uploadDocuments,
} from "@/serverActions/document";
import { useAuthStore } from "@/components/store/auth.store";

export const useUploadDocuments = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (formData: FormData) => {
            return await uploadDocuments({ data: formData });
        },

        onSuccess: (data) => {
            notify.success(data?.message);
            queryClient.invalidateQueries({ queryKey: ["my-documents"] });
        },
    });
};

export const useMyDocuments = () => {
    const user = useAuthStore((s) => s.user);

    return useQuery({
        queryKey: ["my-documents", user?.id],
        queryFn: () => getMyDocuments(),
        enabled: !!user?.id,
    });
};

export const useAllDocuments = () => {
    return useQuery({
        queryKey: ["all-documents"],
        queryFn: () => getAllMyDocuments(),
    })
}

export const useReviewDocument = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: { employeeId: number; type: string; status: "APPROVED" | "REJECTED" }) =>
            reviewDocument({ data }),

        onSuccess: (data) => {
            notify.success(data?.message);
            queryClient.invalidateQueries({ queryKey: ["all-documents"] });
        },

        onError: (error: any) => {
            notify.error(error?.message || "Failed to review document");
        },
    });
};

export const useDeleteDocument = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: { employeeId: number; type: string }) =>
            deleteDocument({ data }),

        onSuccess: (data) => {
            notify.success(data?.message);
            queryClient.invalidateQueries({ queryKey: ["all-documents"] });
        },

        onError: (error: any) => {
            notify.error(error?.message || "Failed to delete document");
        },
    });
};

export const useDeleteMyDocument = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: { type: string }) => deleteMyDocument({ data }),

        onSuccess: (data) => {
            notify.success(data?.message);
            queryClient.invalidateQueries({ queryKey: ["my-documents"] });
        },

        onError: (error: any) => {
            notify.error(error?.message || "Failed to delete document");
        },
    });
};