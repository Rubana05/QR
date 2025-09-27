import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  CircleCheck as CheckCircle,
  BookOpen,
  Code,
  Lightbulb,
  Trophy,
  Send
} from 'lucide-react';
import type { LearningSection } from '@/data/cpp-lessons';

interface LearningContentProps {
  sections: LearningSection[];
}

type TestVerdict = 'AC' | 'WA' | 'CE' | 'RE' | 'TLE' | 'MLE' | 'UNKNOWN';

const RAPIDAPI_HOST = 'judge0-ce.p.rapidapi.com';
const RAPIDAPI_KEY = import.meta.env.VITE_JUDGE0_RAPIDAPI_KEY || 'REPLACE_WITH_YOUR_RAPIDAPI_KEY';

const languageToId: Record<string, number> = { cpp: 54, c: 50, python: 71, java: 62, javascript: 63 };

const USE_BASE64 = false;
const toPayload = (s: string) => (USE_BASE64 ? btoa(unescape(encodeURIComponent(s))) : s);
const fromPayload = (s?: string) => (s ? (USE_BASE64 ? decodeURIComponent(escape(atob(s))) : s) : '');

const normalize = (s: string) =>
  s.replace(/\r\n/g, '\n').split('\n').map(line => line.trimEnd()).join('\n').trim();

const judge0StatusToVerdict = (
  statusId?: number,
  hasCE?: boolean,
  hasRE?: boolean,
  timedOut?: boolean,
  memExceeded?: boolean
) => {
  if (hasCE) return 'CE';
  if (timedOut) return 'TLE';
  if (memExceeded) return 'MLE';
  if (hasRE) return 'RE';
  if (statusId === 3) return 'AC';
  return 'UNKNOWN';
};

export default function LearningContent({ sections }: LearningContentProps) {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

  const [userCode, setUserCode] = useState('');
  const [stdin, setStdin] = useState('');

  const [runStatus, setRunStatus] = useState('');
  const [runOutput, setRunOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const [submitStatus, setSubmitStatus] = useState('');
  const [submitSummary, setSubmitSummary] = useState('');
  const [testResults, setTestResults] = useState<Array<{ index: number; verdict: TestVerdict }>>([]);
  const [finalVerdict, setFinalVerdict] = useState<TestVerdict | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [lessonCompleted, setLessonCompleted] = useState(false);

  const currentSection = sections[currentSectionIndex];
  const currentLesson = currentSection?.lessons[currentLessonIndex];

  const totalLessons = sections.reduce((sum, s) => sum + s.totalLessons, 0);
  const completedLessons = sections.reduce((sum, s) => sum + s.completedLessons, 0);
  const overallProgress = Math.round((completedLessons / totalLessons) * 100);

  const lessonLanguage = (currentLesson?.exercise?.language || 'cpp').toLowerCase();
  const language_id = languageToId[lessonLanguage] || languageToId.cpp;

  const hiddenTests: Array<{ input: string; expected: string }> = currentLesson?.exercise?.hiddenTests || [];

  const goToNextLesson = () => {
    if (currentLessonIndex < currentSection.lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
      resetLessonState();
    } else if (currentSectionIndex < sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1);
      setCurrentLessonIndex(0);
      resetLessonState();
    }
  };

  const goToPreviousLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
      resetLessonState();
    } else if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
      const prevSection = sections[currentSectionIndex - 1];
      setCurrentLessonIndex(prevSection.lessons.length - 1);
      resetLessonState();
    }
  };

  const resetLessonState = () => {
    setUserCode('');
    setStdin('');
    setRunStatus('');
    setRunOutput('');
    setIsRunning(false);

    setSubmitStatus('');
    setSubmitSummary('');
    setTestResults([]);
    setFinalVerdict(null);
    setIsSubmitting(false);

    setLessonCompleted(false);
  };

  const markLessonComplete = () => {
    setLessonCompleted(true);
    currentLesson.completed = true;
    currentSection.completedLessons = currentSection.lessons.filter(l => l.completed).length;
  };

  const buildCombinedOutput = (r: any) => {
    const parts: string[] = [];
    if (r.compile_output) parts.push(`Compile Output:\n${r.compile_output}`);
    if (r.stderr) parts.push(`Stderr:\n${r.stderr}`);
    if (r.stdout) parts.push(`Stdout:\n${r.stdout}`);
    if (r.message && !r.stdout && !r.stderr && !r.compile_output) parts.push(`Message:\n${r.message}`);
    if (parts.length === 0) parts.push('No output received.');
    return parts.join('\n\n');
  };

  const createSubmission = async (source_code: string, stdinStr: string) => {
    try {
      const res = await fetch(
        `https://${RAPIDAPI_HOST}/submissions?base64_encoded=${USE_BASE64 ? 'true' : 'false'}&wait=false`,
        {
          method: 'POST',
          headers: {
            'X-RapidAPI-Key': RAPIDAPI_KEY,
            'X-RapidAPI-Host': RAPIDAPI_HOST,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            source_code: toPayload(source_code),
            language_id,
            stdin: toPayload(stdinStr),
          }),
        }
      );
      if (!res.ok) {
        const text = await res.text();
        return { error: `Create failed: ${res.status}`, body: text } as const;
      }
      const data = await res.json();
      return { token: data.token as string } as const;
    } catch (e: any) {
      return { error: `Create exception: ${e?.message || String(e)}` } as const;
    }
  };

  const fetchSubmissionResult = async (token: string) => {
    try {
      const res = await fetch(
        `https://${RAPIDAPI_HOST}/submissions/${token}?base64_encoded=${USE_BASE64 ? 'true' : 'false'}`,
        {
          method: 'GET',
          headers: {
            'X-RapidAPI-Key': RAPIDAPI_KEY,
            'X-RapidAPI-Host': RAPIDAPI_HOST,
          },
        }
      );
      if (!res.ok) {
        const text = await res.text();
        return { error: `Result failed: ${res.status}`, body: text } as const;
      }
      const data = await res.json();
      if (USE_BASE64) {
        data.stdout = fromPayload(data.stdout);
        data.stderr = fromPayload(data.stderr);
        data.compile_output = fromPayload(data.compile_output);
        data.message = fromPayload(data.message);
      }
      return { data } as const;
    } catch (e: any) {
      return { error: `Result exception: ${e?.message || String(e)}` } as const;
    }
  };

  const handleRun = async () => {
    if (!userCode.trim()) {
      setRunStatus('Missing code');
      setRunOutput('Please paste or type your solution code first.');
      return;
    }
    setIsRunning(true);
    setRunStatus('Queued...');
    setRunOutput('');

    const created = await createSubmission(userCode, stdin);
    if ('error' in created) {
      setRunStatus(created.error);
      setRunOutput(created.body || '');
      setIsRunning(false);
      return;
    }

    while (true) {
      const res = await fetchSubmissionResult(created.token);
      if ('error' in res) {
        setRunStatus(res.error);
        setRunOutput(res.body || '');
        setIsRunning(false);
        return;
      }
      const r = res.data;
      const id = r?.status?.id;
      const desc = r?.status?.description || '';
      if (id === 1) setRunStatus(`In Queue... (${desc})`);
      if (id === 2) setRunStatus(`Processing... (${desc})`);
      if (id > 2) {
        const combined = buildCombinedOutput(r);
        setRunStatus(desc || 'Done');
        setRunOutput(combined);
        break;
      }
      await new Promise(r => setTimeout(r, 900));
    }

    setIsRunning(false);
  };

  const handleSubmit = async () => {
    if (!userCode.trim()) {
      setSubmitStatus('Please write your solution before submitting.');
      setFinalVerdict(null);
      setTestResults([]);
      setSubmitSummary('');
      return;
    }
    const localHidden: Array<{ input: string; expected: string }> = currentLesson?.exercise?.hiddenTests || [];
    if (!localHidden.length) {
      setSubmitStatus('No hidden tests configured for this exercise.');
      setFinalVerdict(null);
      setTestResults([]);
      setSubmitSummary('');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('Submitting to judge...');
    setFinalVerdict(null);
    setTestResults([]);
    setSubmitSummary('');

    const creations = await Promise.all(localHidden.map(t => createSubmission(userCode, t.input)));
    const createErrors = creations.map((c, i) => ('error' in c ? `#${i + 1}: ${c.error}` : null)).filter(Boolean) as string[];
    if (createErrors.length) {
      setSubmitStatus('Some submissions failed to create.');
      setSubmitSummary(createErrors.join('\n'));
      setIsSubmitting(false);
      return;
    }

    const tokens = creations.map(c => (c as { token: string }).token);

    const results: any[] = new Array(tokens.length).fill(null);
    const done = new Set<number>();
    while (done.size < tokens.length) {
      await Promise.all(
        tokens.map(async (tk, idx) => {
          if (done.has(idx)) return;
          const res = await fetchSubmissionResult(tk);
          if ('error' in res) {
            results[idx] = { error: res.error, body: res.body };
            done.add(idx);
            return;
          }
          const r = res.data;
          if (r?.status?.id > 2) {
            results[idx] = r;
            done.add(idx);
          }
        })
      );
      if (done.size < tokens.length) {
        setSubmitStatus(`Judging... (${done.size}/${tokens.length} finished)`);
        await new Promise(r => setTimeout(r, 900));
      }
    }

    const perTest: Array<{ index: number; verdict: TestVerdict }> = [];
    let allAC = true;

    results.forEach((r, i) => {
      if (r?.error) {
        perTest.push({ index: i + 1, verdict: 'UNKNOWN' });
        allAC = false;
        return;
      }
      const hasCE = !!r?.compile_output;
      const hasRE = !!r?.stderr && !hasCE;
      const desc = (r?.status?.description || '').toLowerCase();
      const timedOut = desc.includes('time limit');
      const memExceeded = desc.includes('memory limit');

      let verdict = judge0StatusToVerdict(r?.status?.id, hasCE, hasRE, timedOut, memExceeded);
      if (verdict === 'AC' || verdict === 'UNKNOWN') {
        const actual = normalize(r?.stdout ?? '');
        const expected = normalize(localHidden[i].expected);
        verdict = actual === expected ? 'AC' : 'WA';
      }
      if (verdict !== 'AC') allAC = false;
      perTest.push({ index: i + 1, verdict });
    });

    const passed = perTest.filter(t => t.verdict === 'AC').length;
    const summary = `Passed ${passed}/${perTest.length} tests`;

    setTestResults(perTest);
    setSubmitSummary(summary);
    setFinalVerdict(allAC ? 'AC' : 'WA');
    setSubmitStatus(allAC ? 'All tests passed!' : 'Some tests failed.');
    if (allAC) {
      setLessonCompleted(true);
      currentLesson.completed = true;
      currentSection.completedLessons = currentSection.lessons.filter(l => l.completed).length;
    }

    setIsSubmitting(false);
  };

  if (!currentSection || !currentLesson) return <div>Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Simplified sticky header without logo */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <Card className="border-0 shadow-none">
          <CardHeader className="py-3">
            <div className="flex items-center justify-between gap-4">
              {/* Left: titles + progress */}
              <div className="min-w-0">
                <CardTitle className="text-base sm:text-lg text-foreground truncate">
                  {currentSection.title}
                </CardTitle>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">{currentLesson.title}</p>
                <div className="mt-2 space-y-1">
                  <div className="flex items-center justify-between text-[11px] sm:text-xs text-muted-foreground">
                    <span>Lesson {currentLessonIndex + 1} of {currentSection.lessons.length}</span>
                    <span>{completedLessons} / {totalLessons} lessons completed</span>
                  </div>
                  <Progress value={overallProgress} className="h-2" />
                </div>
              </div>

              {/* Right: actions (all green) */}
              <div className="flex items-center flex-wrap gap-2 justify-end">
                <Button
                  onClick={handleRun}
                  disabled={isRunning || isSubmitting}
                  className="h-9 px-3 bg-green-600 hover:bg-green-700 text-white"
                >
                  <Play className="mr-2 h-3.5 w-3.5" />
                  {isRunning ? 'Running...' : 'Run'}
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={isRunning || isSubmitting}
                  className="h-9 px-3 bg-green-600 hover:bg-green-700 text-white"
                >
                  <Send className="mr-2 h-3.5 w-3.5" />
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </Button>
                <Button
                  onClick={markLessonComplete}
                  variant="outline"
                  className="h-9 px-3 border-green-600 text-green-700 hover:bg-green-50"
                >
                  <CheckCircle className="mr-2 h-3.5 w-3.5" />
                  Complete
                </Button>

                <div className="mx-1 h-6 w-px bg-border hidden md:block" />

                <Button
                  variant="outline"
                  onClick={goToPreviousLesson}
                  disabled={currentSectionIndex === 0 && currentLessonIndex === 0}
                  className="h-9 px-3 border-green-600 text-green-700 hover:bg-green-50"
                  aria-label="Previous lesson"
                  title="Previous lesson"
                >
                  <ChevronLeft className="mr-1.5 h-4 w-4" />
                  Prev
                </Button>
                <Button
                  onClick={goToNextLesson}
                  disabled={
                    currentSectionIndex === sections.length - 1 &&
                    currentLessonIndex === currentSection.lessons.length - 1
                  }
                  className="h-9 px-3 bg-green-600 hover:bg-green-700 text-white"
                  aria-label="Next lesson"
                  title="Next lesson"
                >
                  Next
                  <ChevronRight className="ml-1.5 h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Equal split layout on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center text-foreground">
                  <BookOpen className="w-5 h-5 mr-2 text-primary" />
                  {currentLesson.title}
                </CardTitle>
                {lessonCompleted && (
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Completed
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose prose-gray max-w-none">
                <div className="whitespace-pre-line text-muted-foreground leading-relaxed">
                  {currentLesson.content}
                </div>
              </div>
            </CardContent>
          </Card>

          {currentLesson.codeExample && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-foreground">
                  <Code className="w-5 h-5 mr-2 text-green-600" />
                  Code Example
                </CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                  <code className="text-sm text-foreground">{currentLesson.codeExample}</code>
                </pre>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {currentLesson.exercise && (
            <><Card>
                          <CardHeader>
                              <CardTitle className="flex items-center text-foreground">
                                  <Trophy className="w-5 h-5 mr-2 text-yellow-600" />
                                  Practice Exercise
                              </CardTitle>
                          </CardHeader>
                          <CardContent>
                              <Tabs defaultValue="exercise" className="w-full">
                                  <TabsList className="grid w-full grid-cols-3 bg-muted">
                                      <TabsTrigger value="exercise">Exercise</TabsTrigger>
                                      <TabsTrigger value="hints">Hints</TabsTrigger>
                                      <TabsTrigger value="solution">Solution</TabsTrigger>
                                  </TabsList>

                                  <TabsContent value="exercise" className="space-y-4">
                                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                                          <p className="text-foreground font-medium">Question:</p>
                                          <p className="text-muted-foreground mt-2">
                                              {currentLesson.exercise.question}
                                          </p>
                                          <div className="mt-2 text-xs text-muted-foreground">
                                              Language: {lessonLanguage.toUpperCase()} (Judge0 id {language_id})
                                          </div>
                                          {hiddenTests.length > 0 && (
                                              <div className="mt-1 text-xs text-muted-foreground">
                                                  Hidden tests are configured for this exercise.
                                              </div>
                                          )}
                                      </div>

                                      <div>
                                          <label className="block text-sm font-medium text-foreground mb-2">
                                              Your Code:
                                          </label>
                                          <Textarea
                                              value={userCode}
                                              onChange={(e) => setUserCode(e.target.value)}
                                              className="font-mono text-sm min-h-[200px]"
                                              placeholder={`Write your ${lessonLanguage.toUpperCase()} code here...`} />
                                      </div>

                                      <div>
                                          <label className="block text-sm font-medium text-foreground mb-2">
                                              Program Input (stdin):
                                          </label>
                                          <Textarea
                                              value={stdin}
                                              onChange={(e) => setStdin(e.target.value)}
                                              className="font-mono text-sm min-h-[80px]"
                                              placeholder="Optional input for quick Run..." />
                                      </div>

                                      {(runStatus || runOutput) && (
                                          <div className="mt-4 space-y-2">
                                              {runStatus && (
                                                  <div className="text-sm text-muted-foreground">Run Status: {runStatus}</div>
                                              )}
                                              <pre className="bg-muted p-3 rounded-md border overflow-x-auto text-sm text-foreground whitespace-pre-wrap">
                                                  {runOutput}
                                              </pre>
                                          </div>
                                      )}

                                      {(submitStatus || finalVerdict || submitSummary || testResults.length > 0) && (
                                          <div className="mt-6 space-y-3">
                                              {finalVerdict === 'AC' && (
                                                  <div className="rounded-md border border-green-200 bg-green-50 p-3 text-green-800 text-sm">
                                                      🎉 All tests passed! Verdict: AC
                                                  </div>
                                              )}
                                              {finalVerdict && finalVerdict !== 'AC' && (
                                                  <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-amber-800 text-sm">
                                                      Verdict: {finalVerdict}. {submitStatus || 'Some tests failed.'}
                                                  </div>
                                              )}
                                              {!finalVerdict && submitStatus && (
                                                  <div className="text-sm text-muted-foreground">{submitStatus}</div>
                                              )}
                                              {submitSummary && (
                                                  <div className="text-sm text-foreground">{submitSummary}</div>
                                              )}
                                              {testResults.length > 0 && (
                                                  <div className="text-sm">
                                                      <div className="font-medium mb-1">Per-test verdicts:</div>
                                                      <ul className="list-disc ml-5 space-y-1">
                                                          {testResults.map((t) => (
                                                              <li key={t.index} className="text-foreground">
                                                                  Test {t.index}: {t.verdict}
                                                              </li>
                                                          ))}
                                                      </ul>
                                                  </div>
                                              )}
                                          </div>
                                      )}
                                  </TabsContent>

                                  <TabsContent value="hints" className="space-y-4">
                                      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                                          <div className="flex items-center mb-3">
                                              <Lightbulb className="w-5 h-5 text-yellow-600 mr-2" />
                                              <span className="font-medium text-foreground">Hints:</span>
                                          </div>
                                          <ul className="space-y-2 text-muted-foreground">
                                              {currentLesson.exercise.hints.map((hint, i) => (
                                                  <li key={i} className="flex items-start">
                                                      <span className="text-yellow-600 mr-2">•</span>
                                                      {hint}
                                                  </li>
                                              ))}
                                          </ul>
                                      </div>
                                  </TabsContent>

                                  <TabsContent value="solution" className="space-y-4">
                                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                                          <p className="font-medium text-foreground mb-3">Solution:</p>
                                          <pre className="bg-white p-4 rounded-md border overflow-x-auto">
                                              <code className="text-sm text-foreground">{currentLesson.exercise.solution}</code>
                                          </pre>
                                      </div>
                                  </TabsContent>
                              </Tabs>
                          </CardContent>
                      </Card><Card>
                              <CardHeader>
                                  <CardTitle className="text-foreground">Section Progress</CardTitle>
                              </CardHeader>
                              <CardContent>
                                  <div className="space-y-4">
                                      <div className="flex justify-between text-sm text-muted-foreground">
                                          <span>{currentSection.title}</span>
                                          <span>
                                              {currentSection.completedLessons} / {currentSection.totalLessons}
                                          </span>
                                      </div>
                                      <Progress
                                          value={(currentSection.completedLessons / currentSection.totalLessons) * 100}
                                          className="h-2" />
                                      <div className="grid grid-cols-4 gap-2">
                                          {currentSection.lessons.map((l, i) => (
                                              <div
                                                  key={l.id}
                                                  className={`h-2 rounded-full ${l.completed ? 'bg-green-500' : i === currentLessonIndex ? 'bg-primary' : 'bg-muted'}`} />
                                          ))}
                                      </div>
                                  </div>
                              </CardContent>
                          </Card></>
          )}
        </div>
      </div>
    </div>
  );
}
