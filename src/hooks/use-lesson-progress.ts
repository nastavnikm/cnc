"use client";

import { useState, useEffect, useCallback } from 'react';

const PROGRESS_KEY = 'cnc_mastery_progress';

// Helper function to safely get progress from localStorage
const getProgress = (): string[] => {
  // This function should only be called on the client side
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const progress = window.localStorage.getItem(PROGRESS_KEY);
    return progress ? JSON.parse(progress) : [];
  } catch (error) {
    console.error('Failed to read progress from localStorage', error);
    return [];
  }
};

export const useLessonProgress = () => {
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // This effect runs once on the client after hydration
    setCompletedLessons(getProgress());
    setIsInitialized(true);
  }, []);

  const completeLesson = useCallback((lessonId: string) => {
    setCompletedLessons(prev => {
      const newProgress = [...new Set([...prev, lessonId])];
      try {
        window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(newProgress));
      } catch (error) {
        console.error('Failed to save progress to localStorage', error);
      }
      return newProgress;
    });
  }, []);

  const isCompleted = useCallback(
    (lessonId: string) => {
      return completedLessons.includes(lessonId);
    },
    [completedLessons]
  );

  const progressPercentage = useCallback(
    (totalLessons: number) => {
      if (totalLessons === 0) return 0;
      return (completedLessons.length / totalLessons) * 100;
    },
    [completedLessons]
  );

  return { completedLessons, completeLesson, isCompleted, progressPercentage, isInitialized };
};
