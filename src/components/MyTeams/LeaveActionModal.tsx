import { useState } from "react";
import { useActionLeave } from "@/hooks/useClientLeave";

interface Props {
  leaveId: number;
  onClose: () => void;
}

const LeaveActionModal = ({ leaveId, onClose }: Props) => {
  const [status, setStatus] = useState<"APPROVED" | "REJECTED">("APPROVED");
  const [comment, setComment] = useState("");

  const { mutate, isPending } = useActionLeave();

  const handleSubmit = () => {
    mutate(
      {
        id: leaveId,
        payload: {
          status,
          comment,
        },
      },
      {
        onSuccess: () => onClose(),
      }
    );
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 animate-fadeIn">
        <h3 className="text-lg font-bold text-slate-800 mb-4">
          Leave Action
        </h3>

        <label className="block text-sm font-medium text-slate-600 mb-1">
          Decision
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as any)}
          className="w-full border rounded-lg px-3 py-2 mb-4"
        >
          <option value="APPROVED">Approve</option>
          <option value="REJECTED">Reject</option>
        </select>

        <label className="block text-sm font-medium text-slate-600 mb-1">
          Comment
        </label>
        <textarea
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 mb-6"
          placeholder="Optional but recommended"
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
          >
            Cancel
          </button>

          <button
            disabled={isPending}
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
          >
            {isPending ? "Processing..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeaveActionModal;
