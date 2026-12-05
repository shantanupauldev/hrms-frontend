import api from "@/lib/api";

// File upload, preview (PDF blob), and DELETE stay client-side:
// - uploadSignature: File binary can't serialize through createServerFn (SuperJSON)
// - previewLetter: returns PDF blob — binary can't serialize through SuperJSON
// - deleteLetter: createServerFn only supports GET and POST

export type PreviewLetterInput = {
  employeeId: number;
  letterType: "EXPERIENCE" | "NOC";
  gender: "MALE" | "FEMALE";
  issueDate?: string;
  customText?: string;
};

export const HrLetterService = {
  uploadSignature: async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await api.post("/hr-letters/signature", formData);
    return res.data;
  },

  // Returns a temporary blob URL — caller must open it; URL is auto-revoked after 30s
  previewLetter: async (payload: PreviewLetterInput): Promise<string> => {
    const res = await api.post("/hr-letters/preview", payload, {
      responseType: "blob",
    });
    const url = URL.createObjectURL(
      new Blob([res.data], { type: "application/pdf" }),
    );
    return url;
  },

  deleteLetter: async (id: number) => {
    const res = await api.delete(`/hr-letters/${id}`);
    return res.data;
  },
};
