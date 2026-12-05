import React from "react";
import { useCreateTask, useUsers } from "@/hooks/useTask";
import Spinner from "../ui/Spinner";
import { useForm } from "react-hook-form";
import { PlusCircle, AlertCircle, Send } from "lucide-react";

type FormType = {
  title: string;
  description: string;
  priority: string;
  dueDate: string;
  assignedToId: string;
};

const fieldCls =
  "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400";

const CreateTask = () => {
  const { mutate, isPending } = useCreateTask();
  const { data, isLoading } = useUsers();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormType>({
    defaultValues: { priority: "MEDIUM" },
  });

  const employees =
    data?.data?.filter((u: any) => u.roles?.includes("EMPLOYEE")) || [];

  const onSubmit = (values: FormType) => {
    mutate(
      { ...values, assignedToId: Number(values.assignedToId) },
      { onSuccess: () => reset() },
    );
  };

  if (isLoading)
    return (
      <div className="py-16 flex justify-center">
        <Spinner />
      </div>
    );

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <PlusCircle size={18} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Create a task</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Assign new work to a team member
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div className="col-span-full">
          <Label text="Task title" />
          <input
            {...register("title", { required: "Title is required" })}
            className={fieldCls}
            placeholder="e.g. Monthly inventory audit"
          />
          {errors.title && <Error text={errors.title.message} />}
        </div>

        <div className="col-span-full">
          <Label text="Description" />
          <textarea
            {...register("description", {
              required: "Description is required",
            })}
            rows={4}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400 resize-none"
            placeholder="Scope of work and deliverables…"
          />
          {errors.description && <Error text={errors.description.message} />}
        </div>

        <div>
          <Label text="Priority" />
          <select
            {...register("priority")}
            className={`${fieldCls} cursor-pointer`}
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>

        <div>
          <Label text="Due date" />
          <input
            type="date"
            {...register("dueDate", { required: "Due date is required" })}
            className={`${fieldCls} cursor-pointer`}
          />
          {errors.dueDate && <Error text={errors.dueDate.message} />}
        </div>

        <div className="col-span-full">
          <Label text="Assignee" />
          <select
            {...register("assignedToId", { required: "Assignee is required" })}
            className={`${fieldCls} cursor-pointer`}
          >
            <option value="">Select an employee</option>
            {employees.map((emp: any) => (
              <option key={emp.id} value={emp.id}>
                {emp.fullName}
              </option>
            ))}
          </select>
          {errors.assignedToId && <Error text={errors.assignedToId.message} />}
        </div>

        <div className="col-span-full pt-4 border-t border-slate-100 flex justify-end">
          <button
            disabled={isPending}
            className="inline-flex items-center gap-2 px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
          >
            {isPending ? (
              <Spinner size="sm" />
            ) : (
              <>
                Create task <Send size={15} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

const Label = ({ text }: { text: string; icon?: React.ReactNode }) => (
  <label className="block text-xs font-medium text-slate-600 mb-1.5">
    {text}
  </label>
);

const Error = ({ text }: { text?: string }) => (
  <div className="flex items-center gap-1.5 text-[11px] font-medium text-rose-600 mt-1">
    <AlertCircle size={12} /> {text}
  </div>
);

export default CreateTask;
