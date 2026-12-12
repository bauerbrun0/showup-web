import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div>
      <h1 className="text-xl font-bold">Welcome to ShowUp</h1>
    </div>
  );
}
