"use client";

import { useState, useEffect, useCallback } from "react";
import { generateNoRepeatWord } from "@/ai/flows/no-repeat-word";
import type { NoRepeatWordOutput } from "@/ai/flows/no-repeat-word";
import { LexiLearnLogo } from "@/components/lexilearn/LexiLearnLogo";
import { WordDisplay } from "@/components/lexilearn/WordDisplay";
import { DifficultySelector, type Difficulty } from "@/components/lexilearn/DifficultySelector";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { RefreshCw } from "lucide-react";

export default function Home() {
  const [difficulty, setDifficulty] = useState<Difficulty>("Easy");
  const [wordData, setWordData] = useState<NoRepeatWordOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [mastered, setMastered] = useState(false);
  const { toast } = useToast();

  const getUsedWords = useCallback((level: Difficulty): string[] => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(`lexilearn_used_words_${level}`);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Failed to parse used words from localStorage", error);
      return [];
    }
  }, []);

  const addUsedWord = useCallback((level: Difficulty, word: string) => {
    if (typeof window === 'undefined') return;
    const usedWords = getUsedWords(level);
    const newUsedWords = [...new Set([...usedWords, word.toLowerCase()])];
    localStorage.setItem(`lexilearn_used_words_${level}`, JSON.stringify(newUsedWords));
  }, [getUsedWords]);
  
  const fetchNewWord = useCallback(async (currentDifficulty: Difficulty) => {
    setLoading(true);
    setMastered(false);

    const usedWords = getUsedWords(currentDifficulty);

    try {
      const result = await generateNoRepeatWord({ difficulty: currentDifficulty, usedWords });
      if (result && result.word) {
        setWordData(result);
        addUsedWord(currentDifficulty, result.word);
      } else {
        setMastered(true);
        setWordData(null);
      }
    } catch (error) {
      console.error("Failed to generate word:", error);
      toast({
        title: "An error occurred",
        description: "Could not fetch a new word. Please try again later.",
        variant: "destructive",
      });
      setMastered(true);
      setWordData(null);
    } finally {
      setLoading(false);
    }
  }, [getUsedWords, addUsedWord, toast]);

  useEffect(() => {
    let initialDifficulty: Difficulty = 'Easy';
    if(typeof window !== 'undefined') {
        const savedDifficulty = localStorage.getItem('lexilearn_difficulty') as Difficulty;
        const validDifficulties: Difficulty[] = ["Easy", "Medium", "Hard"];
        if (savedDifficulty && validDifficulties.includes(savedDifficulty)) {
          initialDifficulty = savedDifficulty;
        }
    }
    setDifficulty(initialDifficulty);
    fetchNewWord(initialDifficulty);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only on initial mount

  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    if (loading) return;
    setDifficulty(newDifficulty);
    localStorage.setItem('lexilearn_difficulty', newDifficulty);
    fetchNewWord(newDifficulty);
  };
  
  return (
    <main className="flex flex-col items-center justify-center min-h-screen w-full p-4 sm:p-6 md:p-8 text-foreground">
      <div className="flex flex-col items-center gap-8 w-full text-center">
        <LexiLearnLogo />
        <DifficultySelector 
          currentDifficulty={difficulty}
          onDifficultyChange={handleDifficultyChange}
          disabled={loading}
        />
        <div className="w-full max-w-2xl min-h-[380px] flex items-center justify-center">
            <WordDisplay 
              wordData={wordData}
              loading={loading}
              mastered={mastered}
            />
        </div>
        <Button onClick={() => fetchNewWord(difficulty)} disabled={loading || mastered} size="lg" className="shadow-lg">
          <RefreshCw className={`mr-2 h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
          {loading ? "Generating..." : "Next Word"}
        </Button>
      </div>
    </main>
  );
}
