import { useCreateHoliday } from "@/hooks/useHolidays";
import { useForm } from "react-hook-form";
import BulkHolidayUpload from "./BulkHolidayUpload";
import { CalendarPlus, Info, CheckCircle } from "lucide-react";

type CreateHolidayForm = {
  date: string;
  name: string;
  type: "H" | "O";
};

const fieldCls =
  "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 placeholder:text-slate-400";
const labelCls = "block text-xs font-medium text-slate-600 mb-1.5";
const errCls = "mt-1 text-[11px] font-medium text-rose-600";

const CreateHoliday = () => {
  const currentYear = new Date().getFullYear();
  const { mutate: createHoliday, isPending } = useCreateHoliday(currentYear);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<CreateHolidayForm>({
    defaultValues: { date: "", name: "", type: "H" },
  });

  const selectedDate = watch("date");

  const onSubmit = (formData: CreateHolidayForm) => {
    const dateObj = new Date(formData.date);
    createHoliday({
      date: formData.date,
      day: dateObj.toLocaleDateString("en-US", { weekday: "long" }),
      name: formData.name,
      type: formData.type,
    });
    reset();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <CalendarPlus size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Manual entry</h3>
            <p className="text-xs text-slate-500 mt-0.5">Add a single holiday</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
          <div>
            <label className={labelCls}>Holiday date</label>
            <input
              type="date"
              {...register("date", { required: "Date is required" })}
              className={fieldCls}
            />
            {errors.date && <p className={errCls}>{errors.date.message}</p>}
          </div>

          <div>
            <label className={labelCls}>Holiday name</label>
            <input
              type="text"
              placeholder="e.g. Annual Foundation Day"
              {...register("name", { required: "Holiday name is required" })}
              className={fieldCls}
            />
            {errors.name && <p className={errCls}>{errors.name.message}</p>}
          </div>

          <div>
            <label className={labelCls}>Classification</label>
            <select {...register("type")} className={`${fieldCls} cursor-pointer`}>
              <option value="H">Mandatory holiday (H)</option>
              <option value="O">Optional / restricted (O)</option>
            </select>
          </div>

          {selectedDate && (
            <div className="flex items-center gap-2 px-3 h-10 bg-blue-50 border border-blue-100 rounded-lg">
              <Info size={15} className="text-blue-500 shrink-0" />
              <p className="text-xs font-medium text-blue-700">
                Falls on a{" "}
                {new Date(selectedDate).toLocaleDateString("en-US", {
                  weekday: "long",
                })}
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-2 px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
            >
              {isPending ? (
                "Saving…"
              ) : (
                <>
                  <CheckCircle size={15} /> Create holiday
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <div className="lg:col-span-7">
        <BulkHolidayUpload />
      </div>
    </div>
  );
};

export default CreateHoliday;
