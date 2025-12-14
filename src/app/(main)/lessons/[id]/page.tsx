import { notFound } from 'next/navigation';
import { lessons } from '@/lib/lessons';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import Quiz from '@/components/quiz';
import { Code, BookOpen, Eye, Lightbulb, Pencil } from 'lucide-react';

type LessonPageProps = {
  params: {
    id: string;
  };
};

const CodeBlock = ({ code }: { code: string }) => (
  <pre className="rounded-md bg-muted p-4 font-code text-sm text-muted-foreground">
    <code>{code}</code>
  </pre>
);

export default function LessonPage({ params }: LessonPageProps) {
  const lesson = lessons.find(l => l.id === params.id);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-4xl font-bold">{lesson.title}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{lesson.description}</p>
      </div>

      <Tabs defaultValue="theory" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="theory"><BookOpen className="mr-2"/>Teorija</TabsTrigger>
          <TabsTrigger value="examples"><Code className="mr-2"/>Primeri</TabsTrigger>
          <TabsTrigger value="practice"><Pencil className="mr-2"/>Vežba</TabsTrigger>
          <TabsTrigger value="visualization"><Eye className="mr-2"/>Vizualizacija</TabsTrigger>
          <TabsTrigger value="quiz"><Lightbulb className="mr-2"/>Kviz</TabsTrigger>
        </TabsList>

        <TabsContent value="theory" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Teorijsko objašnjenje</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="leading-relaxed">{lesson.theory}</p>
              <h3 className="font-headline text-lg font-semibold">Sintaksa</h3>
              <ul className="space-y-2">
                {lesson.syntax.map(s => (
                  <li key={s.name} className="flex items-start">
                    <code className="mr-4 rounded bg-muted px-2 py-1 font-code text-sm font-semibold">{s.name}</code>
                    <span className="text-muted-foreground">{s.description}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="examples" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Praktični primeri koda</CardTitle>
              <CardDescription>Pogledajte kako se ova funkcija koristi u realnim programima.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {lesson.examples.map((ex, index) => (
                <div key={index}>
                  <h4 className="font-semibold">{ex.title}</h4>
                  <p className="mb-2 text-sm text-muted-foreground">{ex.explanation}</p>
                  <CodeBlock code={ex.code} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="practice" className="mt-4">
            <Card>
                <CardHeader>
                    <CardTitle>Interaktivni Editor</CardTitle>
                    <CardDescription>Pokušajte sami da napišete kod. Nema provere, samo vežba!</CardDescription>
                </CardHeader>
                <CardContent>
                    <Textarea 
                        placeholder="Napišite svoj G-kôd ovde..."
                        className="min-h-[200px] w-full font-code text-base"
                    />
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="visualization" className="mt-4">
          <Card>
            <CardHeader>
                <CardTitle>Vizualizacija procesa</CardTitle>
                <CardDescription>{lesson.visualization.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                     <Image 
                        src={lesson.visualization.imageUrl} 
                        alt={lesson.visualization.description}
                        fill
                        className="object-cover"
                        data-ai-hint={lesson.visualization.imageHint}
                     />
                </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quiz" className="mt-4">
            <Quiz questions={lesson.quiz} lessonId={lesson.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
