'use client';

import { useState } from 'react';
import type { QuizQuestion } from '@/lib/lessons';
import { useLessonProgress } from '@/hooks/use-lesson-progress';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, XCircle, ArrowRight, RotateCw } from 'lucide-react';
import Link from 'next/link';

interface QuizProps {
  questions: QuizQuestion[];
  lessonId: string;
}

export default function Quiz({ questions, lessonId }: QuizProps) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const { completeLesson, isCompleted } = useLessonProgress();
  const [showResults, setShowResults] = useState(false);

  const handleAnswerChange = (questionIndex: number, value: string) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: value }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    let allCorrect = true;
    for (let i = 0; i < questions.length; i++) {
      if (answers[i] !== questions[i].correctAnswer) {
        allCorrect = false;
        break;
      }
    }
    if (allCorrect) {
      completeLesson(lessonId);
    }
    setShowResults(true);
  };
  
  const handleRetry = () => {
      setAnswers({});
      setSubmitted(false);
      setShowResults(false);
  }

  const alreadyCompleted = isCompleted(lessonId) && !showResults;

  if (alreadyCompleted) {
    return (
        <Alert variant="default" className="border-green-500 bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-300">
          <CheckCircle className="h-4 w-4 text-green-500" />
          <AlertTitle>Lekcija završena!</AlertTitle>
          <AlertDescription>
            Već ste uspešno završili ovaj kviz. Možete ga ponoviti ako želite.
             <Button onClick={handleRetry} variant="outline" size="sm" className="ml-4">Ponovi Kviz</Button>
          </AlertDescription>
        </Alert>
    )
  }

  if (showResults) {
    const score = questions.reduce((acc, q, i) => acc + (answers[i] === q.correctAnswer ? 1 : 0), 0);
    const allCorrect = score === questions.length;

    return (
      <Card>
        <CardHeader>
          <CardTitle>Rezultati Kviza</CardTitle>
          <CardDescription>Osvojili ste {score} od {questions.length} poena.</CardDescription>
        </CardHeader>
        <CardContent>
            {allCorrect ? (
                 <Alert variant="default" className="border-green-500 bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-300">
                    <CheckCircle className="h-4 w-4 !text-green-500" />
                    <AlertTitle>Čestitamo!</AlertTitle>
                    <AlertDescription>Uspešno ste odgovorili na sva pitanja.</AlertDescription>
                </Alert>
            ) : (
                <Alert variant="destructive">
                    <XCircle className="h-4 w-4" />
                    <AlertTitle>Nije sasvim tačno</AlertTitle>
                    <AlertDescription>Pregledajte objašnjenja ispod i pokušajte ponovo.</AlertDescription>
                </Alert>
            )}

            <div className="mt-6 space-y-4">
                {questions.map((q, i) => {
                    const isCorrect = answers[i] === q.correctAnswer;
                    return (
                         <div key={i} className={`p-4 rounded-md ${isCorrect ? 'bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800'}`}>
                            <p className="font-semibold">{q.question}</p>
                            <p className={`text-sm ${isCorrect ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>Vaš odgovor: {answers[i] || 'Niste odgovorili'}</p>
                            {!isCorrect && <p className="text-sm text-green-700 dark:text-green-300">Tačan odgovor: {q.correctAnswer}</p>}
                            <p className="mt-2 text-sm text-muted-foreground">{q.explanation}</p>
                        </div>
                    )
                })}
            </div>
        </CardContent>
         <CardFooter className="flex justify-end gap-2">
            <Button variant="outline" onClick={handleRetry}><RotateCw/> Pokušaj ponovo</Button>
            {allCorrect && (
              <Button asChild>
                <Link href="/lessons">
                  Sve Lekcije <ArrowRight className="ml-2" />
                </Link>
              </Button>
            )}
        </CardFooter>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {questions.map((q, index) => (
        <Card key={index}>
            <CardHeader>
                <CardTitle>Pitanje {index + 1}</CardTitle>
                <CardDescription>{q.question}</CardDescription>
            </CardHeader>
          <CardContent>
            <RadioGroup onValueChange={(value) => handleAnswerChange(index, value)} value={answers[index]}>
              <div className="space-y-2">
                {q.options.map((option, optionIndex) => (
                  <div key={optionIndex} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`q${index}-o${optionIndex}`} />
                    <Label htmlFor={`q${index}-o${optionIndex}`}>{option}</Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
        </Card>
      ))}
      <div className="flex justify-end">
        <Button onClick={handleSubmit} disabled={Object.keys(answers).length !== questions.length}>
          Završi Kviz
        </Button>
      </div>
    </div>
  );
}
