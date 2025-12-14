import { lessons, type Lesson } from '@/lib/lessons';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function LessonsPage() {
  const gCodes = lessons.filter(l => l.category === 'G-kôd');
  const mCodes = lessons.filter(l => l.category === 'M-kôd');

  const LessonCard = ({ lesson }: { lesson: Lesson }) => (
    <Link href={`/lessons/${lesson.id}`} className="block h-full">
      <Card className="flex h-full transform flex-col transition-all duration-300 hover:scale-[1.02] hover:shadow-lg dark:hover:shadow-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-headline text-xl">{lesson.title}</CardTitle>
            <Badge variant={lesson.category === 'G-kôd' ? 'default' : 'secondary'}>
              {lesson.category}
            </Badge>
          </div>
          <CardDescription className="pt-2">{lesson.description}</CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto flex justify-end">
            <Button variant="link" asChild className="text-primary">
                <span>
                    Započni lekciju <ArrowRight className="ml-2 h-4 w-4" />
                </span>
            </Button>
        </CardFooter>
      </Card>
    </Link>
  );

  return (
    <div className="space-y-12">
      <div>
        <h2 className="mb-6 font-headline text-3xl font-bold">Glavne G Funkcije</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gCodes.map(lesson => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-6 font-headline text-3xl font-bold">Pomoćne M Funkcije</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mCodes.map(lesson => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      </div>
    </div>
  );
}
