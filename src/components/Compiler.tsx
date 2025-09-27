import { useState, useMemo, lazy, Suspense } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play } from 'lucide-react';

// Lazy-load Monaco only on client
const MonacoEditor = lazy(() => import('@monaco-editor/react'));

const defaultCode = `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`;

const languageToId: Record<string, number> = {
  cpp: 54,        // C++ (GCC)
  python: 71,     // Python 3
  java: 62,       // Java
  javascript: 63, // Node.js
};

const monacoLang: Record<string, string> = {
  cpp: 'cpp',
  python: 'python',
  java: 'java',
  javascript: 'javascript',
};

const RAPIDAPI_HOST = 'judge0-ce.p.rapidapi.com';
// Vite requires static access to env vars. Define VITE_JUDGE0_RAPIDAPI_KEY in a root .env and restart dev server.
const RAPIDAPI_KEY = import.meta.env.VITE_JUDGE0_RAPIDAPI_KEY || '0556ae7dc2msh0b73a094dd19c78p101dffjsn0f4d3e427420';

export default function Compiler() {
  const [language, setLanguage] = useState('cpp');
  const [code, setCode] = useState(defaultCode);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const editorLanguage = useMemo(() => monacoLang[language] || 'plaintext', [language]);

  const createSubmission = async () => {
    const language_id = languageToId[language];
    if (!language_id) {
      setOutput('Selected language is not supported by Judge0.');
      setIsRunning(false);
      return null;
    }

    try {
      const res = await fetch(`https://${RAPIDAPI_HOST}/submissions?base64_encoded=false&wait=false`, {
        method: 'POST',
        headers: {
          'X-RapidAPI-Key': RAPIDAPI_KEY,
          'X-RapidAPI-Host': RAPIDAPI_HOST,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          source_code: code,
          language_id,
          stdin: input,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        setOutput(`Failed to create submission: ${res.status} ${text}`);
        setIsRunning(false);
        return null;
      }
      const data = await res.json();
      return data.token as string;
    } catch (e: any) {
      setOutput(`Error creating submission: ${e?.message || String(e)}`);
      setIsRunning(false);
      return null;
    }
  };

  const fetchSubmissionResult = async (token: string) => {
    try {
      const res = await fetch(`https://${RAPIDAPI_HOST}/submissions/${token}?base64_encoded=false`, {
        method: 'GET',
        headers: {
          'X-RapidAPI-Key': RAPIDAPI_KEY,
          'X-RapidAPI-Host': RAPIDAPI_HOST,
        },
      });
      if (!res.ok) {
        const text = await res.text();
        setOutput(`Failed to fetch submission result: ${res.status} ${text}`);
        setIsRunning(false);
        return null;
      }
      return await res.json();
    } catch (e: any) {
      setOutput(`Error fetching submission result: ${e?.message || String(e)}`);
      setIsRunning(false);
      return null;
    }
  };

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('Queued...');
    const token = await createSubmission();
    if (!token) return;

    let result: any;
    while (true) {
      result = await fetchSubmissionResult(token);
      if (!result) return;
      const statusId = result?.status?.id;
      const statusDesc = result?.status?.description || '';
      if (statusId === 1) setOutput(`In Queue... (${statusDesc})`);
      if (statusId === 2) setOutput(`Processing... (${statusDesc})`);
      if (statusId > 2) break;
      await new Promise(r => setTimeout(r, 1000));
    }

    const parts: string[] = [];
    if (result.compile_output) parts.push(`Compile Output:\n${result.compile_output}`);
    if (result.stderr) parts.push(`Stderr:\n${result.stderr}`);
    if (result.stdout) parts.push(`Stdout:\n${result.stdout}`);
    if (result.message && !result.stdout && !result.stderr && !result.compile_output) parts.push(`Message:\n${result.message}`);
    if (parts.length === 0) parts.push('No output received.');

    setOutput(parts.join('\n\n'));
    setIsRunning(false);
  };

  const handleLanguageChange = (value: string) => {
    setLanguage(value);
    switch (value) {
      case 'python':
        setCode('print("Hello, World!")');
        break;
      case 'java':
        setCode(`public class Main {
  public static void main(String[] args) {
    System.out.println("Hello, World!");
  }
}`);
        break;
      case 'javascript':
        setCode('console.log("Hello, World!");');
        break;
      default:
        setCode(defaultCode);
    }
    setOutput('');
  };

  return (
    <div className="h-full flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center space-x-4">
          <Select value={language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cpp">C++</SelectItem>
              <SelectItem value="python">Python</SelectItem>
              <SelectItem value="java">Java</SelectItem>
              <SelectItem value="javascript">JavaScript</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={handleRun} disabled={isRunning} className="bg-green-600 hover:bg-green-700" size="sm">
            <Play className="w-4 h-4 mr-2" />
            {isRunning ? 'Running...' : 'Run Code'}
          </Button>
        </div>
      </div>

      {/* Main editor + IO panel */}
      <div className="flex-1 flex">
        {/* Monaco Editor */}
        <div className="flex-1 p-0">
          <Card className="h-full bg-white border-gray-200 rounded-none">
            <CardHeader className="py-2 px-4">
              <CardTitle className="text-base text-gray-900">Code Editor</CardTitle>
            </CardHeader>
            <CardContent className="h-[calc(100%-40px)] p-0">
              {typeof window !== 'undefined' && (
                <Suspense fallback={<div className="p-4 text-sm text-gray-600">Loading editor...</div>}>
                  <MonacoEditor
                    height="100%"
                    defaultLanguage={editorLanguage}
                    language={editorLanguage}
                    theme="vs-dark"
                    value={code}
                    onChange={(val) => setCode(val ?? '')}
                    options={{
                      fontSize: 14,
                      minimap: { enabled: false },
                      automaticLayout: true,
                      scrollBeyondLastLine: false,
                      wordWrap: 'on',
                    }}
                  />
                </Suspense>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Input / Output */}
        <div className="w-96 p-4 border-l border-gray-200">
          <Tabs defaultValue="input" className="h-full">
            <TabsList className="grid w-full grid-cols-2 bg-gray-100">
              <TabsTrigger value="input">Input</TabsTrigger>
              <TabsTrigger value="output">Output</TabsTrigger>
            </TabsList>

            <TabsContent value="input" className="h-full">
              <Card className="h-[calc(100%-40px)] bg-white border-gray-200">
                <CardHeader className="py-2">
                  <CardTitle className="text-base text-gray-900">Input</CardTitle>
                </CardHeader>
                <CardContent className="h-full p-0">
                  {typeof window !== 'undefined' && (
                    <Suspense fallback={<div className="p-3 text-sm text-gray-600">Loading input...</div>}>
                      <MonacoEditor
                        height="100%"
                        defaultLanguage="plaintext"
                        language="plaintext"
                        theme="vs"
                        value={input}
                        onChange={(val) => setInput(val ?? '')}
                        options={{
                          fontSize: 13,
                          minimap: { enabled: false },
                          automaticLayout: true,
                          scrollBeyondLastLine: false,
                          wordWrap: 'on',
                          lineNumbers: 'off',
                        }}
                      />
                    </Suspense>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="output" className="h-full">
              <Card className="h-[calc(100%-40px)] bg-white border-gray-200">
                <CardHeader className="py-2">
                  <CardTitle className="text-base text-gray-900">Output</CardTitle>
                </CardHeader>
                <CardContent className="h-full p-0">
                  {typeof window !== 'undefined' && (
                    <Suspense fallback={<div className="p-3 text-sm text-gray-600">Loading output...</div>}>
                      <MonacoEditor
                        height="100%"
                        defaultLanguage="plaintext"
                        language="plaintext"
                        theme="vs"
                        value={output}
                        onChange={() => {}}
                        options={{
                          readOnly: true,
                          fontSize: 13,
                          minimap: { enabled: false },
                          automaticLayout: true,
                          scrollBeyondLastLine: false,
                          wordWrap: 'on',
                          lineNumbers: 'off',
                        }}
                      />
                    </Suspense>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
