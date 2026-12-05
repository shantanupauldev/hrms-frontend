import { createFileRoute } from "@tanstack/react-router";
import LettersComponents from "@/components/LettersComponents/LettersComponents";

export const Route = createFileRoute("/_pathlessLetters/letters-managements")({
  component: RouteComponent,
});

function RouteComponent() {
  return <LettersComponents />;
}
