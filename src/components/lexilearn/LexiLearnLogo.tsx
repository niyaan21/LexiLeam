import { BookOpenIcon } from "@/components/lexilearn/icons";

export function LexiLearnLogo() {
  return (
    <div className="flex items-center justify-center gap-3 text-primary-foreground dark:text-primary-foreground">
      <BookOpenIcon className="h-8 w-8 text-primary" />
      <h1 className="text-4xl font-headline font-bold text-foreground">LexiLearn</h1>
    </div>
  );
}
