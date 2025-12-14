'use client';

import { useLessonProgress } from '@/hooks/use-lesson-progress';
import { lessons } from '@/lib/lessons';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Circle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProgressPage() {
  const { isCompleted, progressPercentage, isInitialized } = useLessonProgress();
  const totalLessons = lessons.length;
  const percentage = progressPercentage(totalLessons);

  const gCodes = lessons.filter(l => l.category === 'G-kôd');
  const mCodes = lessons.filter(l => l.category === 'M-kôd');

  if (!isInitialized) {
    return (
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-6 w-full" />
          </CardContent>
        </Card>
        <div className="grid gap-8 md:grid-cols-2">
            {[...Array(2)].map((_, i) => (
                <Card key={i}>
                    <CardHeader>
                        <Skeleton className="h-7 w-1/3" />
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[...Array(3)].map((_, j) => <Skeleton key={j} className="h-8 w-full" />)}
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Vaš Napredak</CardTitle>
          <CardDescription>Završili ste {Math.round((percentage / 100) * totalLessons)} od {totalLessons} lekcija.</CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={percentage} className="h-4" />
          <p className="mt-2 text-right text-sm font-medium text-primary">{Math.round(percentage)}% završeno</p>
        </CardContent>
      </Card>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl">G-kôd Lekcije</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {gCodes.map(lesson => (
                <li key={lesson.id} className="flex items-center justify-between rounded-md border p-3">
                  <span className="font-medium">{lesson.title}</span>
                  {isCompleted(lesson.id) ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl">M-kôd Lekcije</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {mCodes.map(lesson => (
                <li key={lesson.id} className="flex items-center justify-between rounded-md border p-3">
                  <span className="font-medium">{lesson.title}</span>
                  {isCompleted(lesson.id) ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
