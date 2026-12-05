import { useUpdateHoliday } from "@/hooks/useClientHooks";
import { useForm } from "react-hook-form";
import { FileEdit, X } from "lucide-react";

type EditHolidayForm = {
  date: string;
  name: string;
  type: "H" | "O";
};

const fieldCls =
  "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400";
const labelCls = "block text-xs font-medium text-slate-600 mb-1.5";

const EditHoliday = ({
  holiday,
  year,
  onClose,
}: {
  holiday: any;
  year: number;
  onClose: () => void;
}) => {
  const { mutate: updateHoliday, isPending } = useUpdateHoliday(year);

  const { register, handleSubmit } = useForm<EditHolidayForm>({
    defaultValues: {
      date: holiday.date,
      name: holiday.name,
      type: holiday.type,
    },
  });

  const onSubmit = (data: EditHolidayForm) => {
    const dateObj = new Date(data.date);
    updateHoliday({
      id: holiday.id,
      payload: {
        ...data,
        day: dateObj.toLocaleDateString("en-US", { weekday: "long" }),
      },
    });
    onClose();
  };

  return (
    <div className="bg-white rounded-xl shadow-2xl w-full border border-slate-200 overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <FileEdit size={18} />
          </div>
          <h3 className="text-sm font-semibold text-slate-900">Edit holiday</h3>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
        <div>
          <label className={labelCls}>Holiday date</label>
          <input
            type="date"
            {...register("date", { required: true })}
            className={fieldCls}
          />
        </div>

        <div>
          <label className={labelCls}>Holiday name</label>
          <input
            type="text"
            placeholder="e.g. Independence Day"
            {...register("name", { required: true })}
            className={fieldCls}
          />
        </div>

        <div>
          <label className={labelCls}>Classification</label>
          <select
            {...register("type")}
            className={`${fieldCls} cursor-pointer`}
          >
            <option value="H">Holiday</option>
            <option value="O">Optional</option>
          </select>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 h-10 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
          >
            {isPending ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditHoliday;
