import thoughts from "@/data/inspirationThoughts.json";

type Thought = {
  text: string;
  author: string;
};

export const getDailyThought = (): Thought => {
  const today = new Date();
  const dayIndex =
    Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
        86400000
    ) % thoughts.length;

  return thoughts[dayIndex];
};
