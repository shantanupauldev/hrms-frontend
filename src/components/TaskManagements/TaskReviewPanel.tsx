import { useState } from "react";
import { useReviewTask } from "@/hooks/useTask";

const TaskReviewPanel = ({ taskId }: { taskId: number }) => {
  const { mutate, isPending } = useReviewTask();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const stars = [1, 2, 3, 4, 5];

  return (
    <div
      className="
        mt-6 rounded-2xl
        bg-linear-to-br from-purple-50 via-white to-indigo-50
        border border-purple-200
        shadow-sm
        p-6
        transition hover:shadow-md
      "
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h4 className="text-lg font-bold text-slate-800">
            Manager Review
          </h4>
          <p className="text-xs text-slate-500">
            Provide rating & feedback for completed work
          </p>
        </div>

        <div className="text-purple-600 font-bold text-sm">
          ⭐ {rating}.0
        </div>
      </div>

      <div className="flex gap-3 mb-5">
        {stars.map((star) => (
          <button
            key={star}
            onClick={() => setRating(star)}
            className={`
              h-12 w-12 rounded-xl
              flex items-center justify-center
              text-xl font-bold
              transition-all duration-200
              ${
                rating >= star
                  ? "bg-linear-to-r from-purple-600 to-indigo-600 text-white shadow"
                  : "bg-white border border-slate-200 text-slate-400 hover:border-purple-300"
              }
            `}
          >
            ★
          </button>
        ))}
      </div>

      <div>
        <label className="text-xs font-semibold text-slate-500">
          Feedback
        </label>

        <textarea
          rows={3}
          placeholder="Write performance feedback..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="
            mt-1 w-full rounded-xl border border-slate-200
            px-3 py-2 text-sm
            focus:outline-none focus:ring-2 focus:ring-purple-400
            transition
          "
        />
      </div>

      <button
        disabled={isPending}
        onClick={() =>
          mutate({
            taskId,
            payload: { rating, comment },
          })
        }
        className="
          mt-5 w-full
          rounded-xl py-3 font-semibold text-white
          bg-linear-to-r from-purple-600 to-indigo-600
          hover:from-purple-700 hover:to-indigo-700
          transition-all duration-200
          shadow-sm hover:shadow-md
          disabled:opacity-50
        "
      >
        {isPending ? "Submitting Review..." : "Submit Review"}
      </button>
    </div>
  );
};

export default TaskReviewPanel;