import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  useEffect(() => {
    toast("Toast event");
  }, []);

  return (
    <div>
      <h1 className="text-xl font-bold">Welcome to ShowUp</h1>
    </div>
  );
}
