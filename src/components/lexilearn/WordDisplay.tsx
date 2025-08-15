import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { NoRepeatWordOutput } from "@/ai/flows/no-repeat-word";
import { Trophy } from "lucide-react";

interface WordDisplayProps {
  wordData: NoRepeatWordOutput | null;
  loading: boolean;
  mastered: boolean;
}

export function WordDisplay({ wordData, loading, mastered }: WordDisplayProps) {
  const cardClasses =
    "w-full max-w-2xl bg-card/60 dark:bg-card/40 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-lg rounded-2xl transition-all duration-500 animate-fade-in";

  if (loading) {
    return (
      <Card className={cardClasses}>
        <CardHeader>
          <Skeleton className="h-10 w-3/4 mx-auto" />
          <Skeleton className="h-6 w-1/4 mt-2 mx-auto" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2 text-left">
            <Skeleton className="h-5 w-1/5" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-5/6" />
          </div>
          <div className="space-y-2 text-left">
            <Skeleton className="h-5 w-1/5" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-4/6" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (mastered) {
    return (
      <Card className={cardClasses}>
        <CardHeader className="items-center text-center p-8">
            <Trophy className="w-16 h-16 text-accent mb-4" />
            <CardTitle className="font-headline text-3xl">You’ve mastered this level!</CardTitle>
            <CardDescription className="mt-2">
                Congratulations! Try another difficulty level to continue learning.
            </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (!wordData) {
    return null;
  }

  return (
    <Card className={cardClasses}>
      <CardHeader>
        <CardTitle className="font-headline text-5xl md:text-6xl text-primary capitalize">
          {wordData.word}
        </CardTitle>
        <CardDescription className="text-lg italic">
          {wordData.partOfSpeech}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 text-base md:text-lg text-left">
        <div>
          <h3 className="font-bold font-headline text-xl mb-1">Definition</h3>
          <p>{wordData.definition}</p>
        </div>
        <div>
          <h3 className="font-bold font-headline text-xl mb-1">Example</h3>
          <p className="italic">"{wordData.exampleSentence}"</p>
        </div>
      </CardContent>
    </Card>
  );
}
