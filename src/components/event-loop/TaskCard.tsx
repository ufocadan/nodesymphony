import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Task } from "./types";
import { cva } from "class-variance-authority";
import { Clock, Zap, Cpu } from "lucide-react";

const taskCardVariants = cva(
  "p-2 rounded-md border text-sm text-center font-medium shadow-sm transition-all",
  {
    variants: {
      type: {
        setTimeout: "bg-blue-500/10 border-blue-500/50 text-blue-800 dark:text-blue-300",
        "Promise": "bg-green-500/10 border-green-500/50 text-green-800 dark:text-green-300",
        "async/await": "bg-purple-500/10 border-purple-500/50 text-purple-800 dark:text-purple-300",
      },
    },
  }
);

const typeIcons = {
    setTimeout: <Clock className="w-4 h-4" />,
    Promise: <Zap className="w-4 h-4" />,
    "async/await": <Cpu className="w-4 h-4" />
}

export function TaskCard({ task }: { task: Task }) {
  return (
    <div
      className={cn(taskCardVariants({ type: task.type }))}
    >
      <div className="flex items-center justify-center gap-2">
      {typeIcons[task.type]}
      <span>{task.label}</span>
      </div>
    </div>
  );
}
