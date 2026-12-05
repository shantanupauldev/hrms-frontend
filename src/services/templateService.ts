import api from "@/lib/api";

export const TemplateService = {
  getFiles: async () => {
    const res = await api.get("/internship-templates/files");
    return res.data;
  },

  create: async (formData: FormData) => {
    const res = await api.post("/internship-templates", formData);
    return res.data;
  },

  getAll: async () => {
    const res = await api.get("/internship-templates");
    return res.data;
  },

  delete: async (id: number) => {
    const res = await api.delete(`/internship-templates/${id}`);
    return res.data;
  },

  toggleStatus: async (id: number, status: "activate" | "deactivate") => {
    const res = await api.patch(`/internship-templates/${id}/${status}`);
    return res.data;
  },

  generate: async (employeeId: number, formData?: FormData) => {
    const res = await api.post(
      `/internship-certificates/generate/${employeeId}`,
      formData ?? new FormData(),
    );
    return res.data;
  },

  getCompletedInternships: async () => {
    const res = await api.get("/internship-certificates/completed");
    return res.data;
  },

  getDownloadUrl: async (employeeId: number) => {
    const res = await api.get(`/internship-certificates/download/${employeeId}`);
    return res.data;
  },
};
