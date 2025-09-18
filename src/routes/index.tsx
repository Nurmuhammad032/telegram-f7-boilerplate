import { Button } from "@/shared/ui/button";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <div className="text-2xl text-red-500">
      <Button>nima gap</Button>
    </div>
  );
}
