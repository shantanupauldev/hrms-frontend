import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export const uploadDocuments = createServerFn({ method: "POST" })
    .validator((data: FormData) => {
        if (!data) throw new Error("FormData is required");
        return data;
    })
    .handler(async ({ data }) => {
        try {
            const headers = getRequestHeaders();
            const token = getAuthToken(headers.get("cookie"));

            if (!token) throw new Error("Authentication required");

            const res = await api.post(
                "/employees/me/upload-document",
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            return res.data;
        } catch (error: any) {
            throw new Error(
                error?.response?.data?.message ||
                error?.message ||
                "Upload failed"
            );
        }
    });

export const getMyDocuments = createServerFn({ method: "GET" })
    .handler(async () => {
        try {
            const headers = getRequestHeaders();
            const token = getAuthToken(headers.get("cookie"));

            if (!token) throw new Error("Authentication required");

            const res = await api.get("/employees/me/documents", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            return res.data;
        } catch (error: any) {
            throw new Error(
                error?.response?.data?.message ||
                error?.message ||
                "Failed to fetch documents"
            );
        }
    });
export const getAllMyDocuments = createServerFn({ method: "GET" })
    .handler(async () => {
        try {
            const headers = getRequestHeaders();
            const token = getAuthToken(headers.get("cookie"));

            if (!token) throw new Error("Authentication required");

            const res = await api.get("/employees/documents/all", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            return res.data;
        } catch (error: any) {
            throw new Error(
                error?.response?.data?.message ||
                error?.message ||
                "Failed to fetch documents"
            );
        }
    });

export const reviewDocument = createServerFn({ method: "POST" })
    .validator((data: { employeeId: number; type: string; status: "APPROVED" | "REJECTED" }) => data)
    .handler(async ({ data }) => {
        try {
            const headers = getRequestHeaders();
            const token = getAuthToken(headers.get("cookie"));

            if (!token) throw new Error("Authentication required");

            const res = await api.patch(
                `/employees/${data.employeeId}/documents/${data.type}/review`,
                { status: data.status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            return res.data;
        } catch (error: any) {
            throw new Error(
                error?.response?.data?.message ||
                error?.message ||
                "Failed to review document"
            );
        }
    });

export const deleteDocument = createServerFn({ method: "POST" })
    .validator((data: { employeeId: number; type: string }) => data)
    .handler(async ({ data }) => {
        try {
            const headers = getRequestHeaders();
            const token = getAuthToken(headers.get("cookie"));

            if (!token) throw new Error("Authentication required");

            const res = await api.delete(
                `/employees/${data.employeeId}/documents/${data.type}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            return res.data;
        } catch (error: any) {
            throw new Error(
                error?.response?.data?.message ||
                error?.message ||
                "Failed to delete document"
            );
        }
    });

export const deleteMyDocument = createServerFn({ method: "POST" })
    .validator((data: { type: string }) => data)
    .handler(async ({ data }) => {
        try {
            const headers = getRequestHeaders();
            const token = getAuthToken(headers.get("cookie"));

            if (!token) throw new Error("Authentication required");

            const res = await api.delete(
                `/employees/me/documents/${data.type}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            return res.data;
        } catch (error: any) {
            throw new Error(
                error?.response?.data?.message ||
                error?.message ||
                "Failed to delete document"
            );
        }
    });

