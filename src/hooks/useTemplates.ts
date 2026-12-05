import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TemplateService } from "@/services/templateService";
import { notify } from "@/lib/notify";
import { SERVER_SIDR_API } from "@/config";

export const useCreateTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) => TemplateService.create(formData),
    onSuccess: () => {
      notify.success("Template created successfully");
      queryClient.invalidateQueries({ queryKey: ["created-templates"] });
    },
    onError: (err: any) => {
      notify.error(err?.response?.data?.message || "Failed to create template");
    },
  });
};

export const useAllTemplates = () => {
  return useQuery({
    queryKey: ["created-templates"],
    queryFn: TemplateService.getAll,
  });
};

export const useDeleteTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => TemplateService.delete(id),
    onSuccess: () => {
      notify.success("Template purged from repository");
      queryClient.invalidateQueries({ queryKey: ["created-templates"] });
    },
    onError: (err: any) => {
      notify.error(err?.response?.data?.message || "Purge failed");
    },
  });
};

export const useToggleTemplateStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      action,
    }: {
      id: number;
      action: "activate" | "deactivate";
    }) => TemplateService.toggleStatus(id, action),
    onSuccess: (data, variables) => {
      notify.success(
        `Template ${variables.action === "activate" ? "Activated" : "Deactivated"}`,
      );
      queryClient.invalidateQueries({ queryKey: ["created-templates"] });
    },
    onError: (err: any) => {
      notify.error(err?.response?.data?.message || "Status update failed");
    },
  });
};

export type GenerateOverrides = {
  templateId?: number;
  date?: string;
  place?: string;
  signatoryName?: string;
  signatoryDesignation?: string;
  signatureImage?: File;
};

export const useGenerateCertificate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      overrides,
    }: {
      employeeId: number;
      overrides?: GenerateOverrides;
    }) => {
      const fd = new FormData();
      if (overrides?.templateId)
        fd.append("templateId", String(overrides.templateId));
      if (overrides?.date) fd.append("date", overrides.date);
      if (overrides?.place) fd.append("place", overrides.place);
      if (overrides?.signatoryName)
        fd.append("signatoryName", overrides.signatoryName);
      if (overrides?.signatoryDesignation)
        fd.append("signatoryDesignation", overrides.signatoryDesignation);
      if (overrides?.signatureImage)
        fd.append("signatureImage", overrides.signatureImage);
      return TemplateService.generate(employeeId, fd);
    },
    onSuccess: () => {
      notify.success("Certificate generated successfully");
      queryClient.invalidateQueries({ queryKey: ["completed-internships"] });
    },
    onError: (err: any) => {
      notify.error(
        err?.response?.data?.message || "Failed to generate certificate",
      );
    },
  });
};

export const useCompletedInternships = () => {
  return useQuery({
    queryKey: ["completed-internships"],
    queryFn: TemplateService.getCompletedInternships,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useDownloadCertificate = () => {
  return useMutation({
    mutationFn: (employeeId: number) => TemplateService.getDownloadUrl(employeeId),
    onSuccess: (data) => {
      const fileName = data.url.split('/').pop();
      const publicUrl = `${SERVER_SIDR_API}/uploads/certificates/${fileName}`;
      
      window.open(publicUrl, '_blank');
      notify.success("Opening certificate for download...");
    },
    onError: () => notify.error("Failed to retrieve download link"),
  });
};