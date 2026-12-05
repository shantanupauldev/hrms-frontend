import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  updateProfileSchema,
  UpdateProfileInput,
} from "@/validations/userSchemas";
import { useUpdateSelf } from "@/hooks/useClientUser";
import { FiPhone, FiMapPin, FiDroplet, FiLoader } from "react-icons/fi";

const fieldCls =
  "w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
const labelCls =
  "text-xs font-medium text-slate-600 flex items-center gap-1.5";

const EditProfileModal = ({ data, onClose }: any) => {
  const updateSelf = useUpdateSelf();

  const { register, handleSubmit } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      phone: data.phone,
      address: data.address,
      fatherName: data.fatherName,
      motherName: data.motherName,
      emergencyPhone: data.emergencyPhone,
      bloodGroup: data.bloodGroup,
    },
  });

  const onSubmit = (values: UpdateProfileInput) => {
    updateSelf.mutate(values, { onSuccess: onClose });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col h-full min-h-0"
    >
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className={labelCls}>
              <FiPhone className="text-blue-600" /> Phone number
            </label>
            <input
              {...register("phone")}
              placeholder="Ex: 9876543210"
              className={fieldCls}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className={labelCls}>Father's name</label>
            <input
              {...register("fatherName")}
              placeholder="Ex: Rajesh Sharma"
              className={fieldCls}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className={labelCls}>Mother's name</label>
            <input
              {...register("motherName")}
              placeholder="Ex: Anita Sharma"
              className={fieldCls}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className={labelCls}>
              <FiDroplet className="text-rose-600" /> Blood group
            </label>
            <select
              {...register("bloodGroup")}
              className={`${fieldCls} cursor-pointer`}
            >
              <option value="">Select blood group</option>
              {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className={labelCls}>Emergency contact</label>
            <input
              {...register("emergencyPhone")}
              placeholder="Emergency contact number"
              className={fieldCls}
            />
          </div>

          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className={labelCls}>
              <FiMapPin className="text-blue-600" /> Address
            </label>
            <textarea
              {...register("address")}
              rows={3}
              placeholder="Your current home address"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-800 bg-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none"
            />
          </div>
        </div>
      </div>

      <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-3 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 h-10 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={updateSelf.isPending}
          className="inline-flex items-center justify-center gap-2 px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
        >
          {updateSelf.isPending && <FiLoader className="animate-spin" size={14} />}
          {updateSelf.isPending ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
};

export default EditProfileModal;
