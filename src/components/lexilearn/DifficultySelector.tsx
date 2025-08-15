"use client";

import { Button } from "@/components/ui/button";

export type Difficulty = "Easy" | "Medium" | "Hard";

interface DifficultySelectorProps {
  currentDifficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
  disabled: boolean;
}

export function DifficultySelector({
  currentDifficulty,
  onDifficultyChange,
  disabled,
}: DifficultySelectorProps) {
  const difficulties: Difficulty[] = ["Easy", "Medium", "Hard"];

  return (
    <div className="flex justify-center gap-2 sm:gap-4 p-2 bg-card/60 dark:bg-card/40 backdrop-blur-xl border-white/20 shadow-md rounded-full">
      {difficulties.map((level) => (
        <Button
          key={level}
          variant={currentDifficulty === level ? "default" : "ghost"}
          size="sm"
          onClick={() => onDifficultyChange(level)}
          disabled={disabled}
          className={`rounded-full transition-all duration-300 ${currentDifficulty === level ? 'shadow-lg' : ''}`}
        >
          {level}
        </Button>
      ))}
    </div>
  );
}
