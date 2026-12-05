import { useForm } from "react-hook-form";
import { useCreateTemplate } from "@/hooks/useTemplates";
import { FilePlus2 } from "lucide-react";

const TEMPLATE_FILES = [
  { file: "hr-intern.html", label: "HR Intern" },
  { file: "software-development-intern.html", label: "Software Development Intern" },
  { file: "frontend-intern.html", label: "Frontend Development Intern" },
  { file: "backend-intern.html", label: "Backend Development Intern" },
  { file: "web-developer-intern.html", label: "Web Developer Intern" },
];

const fieldCls =
  "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400";
const labelCls = "block text-xs font-medium text-slate-600 mb-1.5";

const CreateTemplates = () => {
  const { mutate: create, isPending } = useCreateTemplate();
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data: any) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("course", data.course);
    formData.append("templateFile", data.templateFile);
    formData.append("signatoryName", data.signatoryName);
    formData.append("signatoryDesignation", data.signatoryDesignation);
    if (data.signatureImage?.[0])
      formData.append("signatureImage", data.signatureImage[0]);
    create(formData, { onSuccess: () => reset() });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <FilePlus2 size={18} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Create a certificate template
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Choose a base HTML file and set the signatory details
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Template name</label>
            <input
              {...register("name", { required: true })}
              className={fieldCls}
              placeholder="e.g. MCA Completion Certificate"
            />
          </div>
          <div>
            <label className={labelCls}>Course name</label>
            <input
              {...register("course", { required: true })}
              className={fieldCls}
              placeholder="e.g. MCA"
            />
          </div>
          <div>
            <label className={labelCls}>Signatory full name</label>
            <input
              {...register("signatoryName", { required: true })}
              className={fieldCls}
              placeholder="e.g. Gunjan Srivastava"
            />
          </div>
          <div>
            <label className={labelCls}>Signatory designation</label>
            <input
              {...register("signatoryDesignation", { required: true })}
              className={fieldCls}
              placeholder="e.g. Director"
            />
          </div>
          <div>
            <label className={labelCls}>Base HTML template</label>
            <select
              {...register("templateFile", { required: true })}
              className={`${fieldCls} cursor-pointer`}
            >
              <option value="">Select template file</option>
              {TEMPLATE_FILES.map(({ file, label }) => (
                <option key={file} value={file}>
                  {label} — {file}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Signature image (optional)</label>
            <input
              type="file"
              accept="image/png,image/jpeg"
              {...register("signatureImage")}
              className="block w-full text-xs text-slate-500 file:mr-3 file:h-10 file:py-0 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            disabled={isPending}
            className="px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
          >
            {isPending ? "Saving…" : "Create template"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTemplates;
