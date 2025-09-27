// src/data/cpp-lessons.ts

export interface ExerciseTest {
  input: string;
  expected: string;
}

export interface Exercise {
  language?: 'cpp' | 'c' | 'python' | 'java' | 'javascript';
  question: string;
  solution: string;
  hints: string[];
  expectedOutput?: string;       // optional single-case checker
  sampleTests?: ExerciseTest[];  // visible tests for learners
  hiddenTests?: ExerciseTest[];  // judge-only tests for Submit
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  codeExample?: string;
  exercise?: Exercise;
  completed: boolean;
}

export interface LearningSection {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  totalLessons: number;
  completedLessons: number;
}

export const cppLearningContent: LearningSection[] = [
  {
    id: 'basics',
    title: 'C++ Basics',
    description:
      'Learn the fundamentals of C++ including variables, data types, operators, control structures, and basic I/O.',
    totalLessons: 12,
    completedLessons: 0,
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to C++',
        content: `C++ is a powerful, general-purpose programming language...`,
        codeExample: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
        exercise: {
          language: 'cpp',
          question:
            "Write a C++ program that prints 'Welcome to C++ Programming!' to the console.",
          solution: `#include <iostream>
using namespace std;

int main() {
    cout << "Welcome to C++ Programming!" << endl;
    return 0;
}`,
          hints: [
            'Use #include <iostream> for input/output operations',
            "Don’t forget the 'using namespace std;' declaration",
            'Use cout << to print to console'
          ],
          expectedOutput: 'Welcome to C++ Programming!',
          sampleTests: [{ input: '', expected: 'Welcome to C++ Programming!' }],
          hiddenTests: [{ input: '', expected: 'Welcome to C++ Programming!' }]
        },
        completed: false
      },
      {
        id: 'variables',
        title: 'Variables and Data Types',
        content: `Variables are containers for storing data values...`,
        codeExample: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int age = 25;
    float height = 5.9f;
    double salary = 50000.50;
    char grade = 'A';
    bool isStudent = true;
    string name = "John Doe";
    cout << "Name: " << name << endl;
    cout << "Age: " << age << endl;
    cout << "Height: " << height << endl;
    cout << "Salary: " << salary << endl;
    cout << "Grade: " << grade << endl;
    cout << "Is Student: " << isStudent << endl;
    return 0;
}`,
        exercise: {
          language: 'cpp',
          question:
            "Create variables for a student's information and print as shown.",
          solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name = "Alice Smith";
    int age = 22;
    double gpa = 3.85;
    bool isGraduated = false;
    cout << "Student Information:" << endl;
    cout << "Name: " << name << endl;
    cout << "Age: " << age << endl;
    cout << "GPA: " << gpa << endl;
    cout << "Graduated: " << (isGraduated ? "Yes" : "No") << endl;
    return 0;
}`,
          hints: ['Include <string>', 'Use appropriate types', 'Print newline'],
          expectedOutput: `Student Information:
Name: Alice Smith
Age: 22
GPA: 3.85
Graduated: No`,
          sampleTests: [
            {
              input: '',
              expected: `Student Information:
Name: Alice Smith
Age: 22
GPA: 3.85
Graduated: No`
            }
          ],
          hiddenTests: [
            {
              input: '',
              expected: `Student Information:
Name: Alice Smith
Age: 22
GPA: 3.85
Graduated: No`
            }
          ]
        },
        completed: false
      },
      {
        id: 'operators',
        title: 'Operators in C++',
        content: `Operators are symbols that perform operations on variables and values...`,
        codeExample: `#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 3;
    cout << a + b << endl;
    return 0;
}`,
        exercise: {
          language: 'cpp',
          question:
            'Read two numbers; print arithmetic results and if first > second.',
          solution: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int num1, num2;
    if(!(cin >> num1 >> num2)) return 0;
    cout << "Arithmetic Operations:" << endl;
    cout << num1 << " + " << num2 << " = " << (num1 + num2) << endl;
    cout << num1 << " - " << num2 << " = " << (num1 - num2) << endl;
    cout << num1 << " * " << num2 << " = " << (num1 * num2) << endl;
    if (num2 != 0) {
        cout << num1 << " / " << num2 << " = " << (num1 / num2) << endl;
        cout << num1 << " % " << num2 << " = " << (num1 % num2) << endl;
    }
    cout << "\\nComparison:" << endl;
    cout << num1 << " > " << num2 << " : " << (num1 > num2) << endl;
    return 0;
}`,
          hints: ['Check division by zero', 'Use cout formatting'],
          hiddenTests: [
            {
              input: '10 3',
              expected: `Arithmetic Operations:
10 + 3 = 13
10 - 3 = 7
10 * 3 = 30
10 / 3 = 3
10 % 3 = 1

Comparison:
10 > 3 : 1`
            },
            {
              input: '2 8',
              expected: `Arithmetic Operations:
2 + 8 = 10
2 - 8 = -6
2 * 8 = 16

Comparison:
2 > 8 : 0`
            },
            {
              input: '7 0',
              expected: `Arithmetic Operations:
7 + 0 = 7
7 - 0 = 7
7 * 0 = 0

Comparison:
7 > 0 : 1`
            }
          ]
        },
        completed: false
      },
      {
        id: 'constants-io',
        title: 'Constants and I/O Formatting',
        content: `Use const/constexpr; format I/O with <iomanip> (fixed, setprecision, boolalpha).`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main() {
  cout<<fixed<<setprecision(2)<<3.14159<<"\\n";
  cout<<boolalpha<<true<<"\\n";
}`,
        exercise: {
          language: 'cpp',
          question: 'Read double x; print with exactly 3 decimals.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){ double x; if(!(cin>>x)) return 0; cout<<fixed<<setprecision(3)<<x<<"\\n"; }`,
          hints: ['Include <iomanip>', 'Use fixed + setprecision(3)'],
          sampleTests: [{ input: '3.1415926', expected: '3.142' }],
          hiddenTests: [
            { input: '3.1415926', expected: '3.142' },
            { input: '100', expected: '100.000' }
          ]
        },
        completed: false
      },
      {
        id: 'type-casting',
        title: 'Type Conversions and Casting',
        content: `Implicit vs explicit (static_cast) conversion; truncation pitfalls.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){ double d=3.7; cout<<(int)d<<" "<<(int)round(d)<<"\\n"; }`,
        exercise: {
          language: 'cpp',
          question: 'Read float; print floor, ceil, rounded (half-up).',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){ double x; if(!(cin>>x)) return 0; cout<<(long long)floor(x)<<" "<<(long long)ceil(x)<<" "<<(long long)llround(x)<<"\\n"; }`,
          hints: ['Use <cmath> floor/ceil/llround'],
          hiddenTests: [
            { input: '3.1', expected: '3 4 3' },
            { input: '-2.6', expected: '-3 -2 -3' },
            { input: '2.5', expected: '2 3 3' }
          ]
        },
        completed: false
      },
      {
        id: 'scope-lifetime',
        title: 'Scope and Lifetime',
        content: `Static locals persist across calls; minimize globals.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int f(){ static int c=0; return ++c; }
int main(){ cout<<f()<<" "<<f()<<" "<<f()<<"\\n"; }`,
        exercise: {
          language: 'cpp',
          question: 'Implement visits(): returns 1,2,3,4 on successive calls; print 4 calls.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int visits(){ static int v=0; return ++v; }
int main(){ cout<<visits()<<" "<<visits()<<" "<<visits()<<" "<<visits()<<"\\n"; }`,
          hints: ['Use static int v', 'Pre-increment'],
          hiddenTests: [{ input: '', expected: '1 2 3 4' }]
        },
        completed: false
      },
      {
        id: 'switch-stmt',
        title: 'Switch Statements',
        content: `Dispatch by integral/enum; use break to avoid fallthrough.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){ int d; cin>>d; switch(d){case 1: cout<<"Mon\\n"; break; default: cout<<"Other\\n";} }`,
        exercise: {
          language: 'cpp',
          question: 'Read integer 1-7; print Mon..Sun else Invalid.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){ int d; if(!(cin>>d)) return 0; const char* days[]={"","Mon","Tue","Wed","Thu","Fri","Sat","Sun"}; if(d>=1&&d<=7) cout<<days[d]<<"\\n"; else cout<<"Invalid\\n"; }`,
          hints: ['Array lookup or switch', 'Validate range'],
          hiddenTests: [
            { input: '1', expected: 'Mon' },
            { input: '7', expected: 'Sun' },
            { input: '0', expected: 'Invalid' }
          ]
        },
        completed: false
      },
      {
        id: 'loops-practice',
        title: 'Loops Practice',
        content: `Pick the loop that best expresses intent; beware off-by-one.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){ int n=5,s=0; for(int i=1;i<=n;i++) s+=i; cout<<s<<"\\n"; }`,
        exercise: {
          language: 'cpp',
          question: 'Read n; print sum of squares 1^2+..+n^2.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){ long long n; if(!(cin>>n)) return 0; long long s=0; for(long long i=1;i<=n;i++) s+=i*i; cout<<s<<"\\n"; }`,
          hints: ['Use long long', 'Accumulate i*i'],
          hiddenTests: [
            { input: '1', expected: '1' },
            { input: '3', expected: '14' },
            { input: '10', expected: '385' }
          ]
        },
        completed: false
      },
      {
        id: 'ternary',
        title: 'Ternary Operator',
        content: `Expression form of if/else; parenthesize nested ternaries.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){ int x; cin>>x; cout<<(x%2? "odd":"even")<<"\\n"; }`,
        exercise: {
          language: 'cpp',
          question: 'Read int; print Positive/Negative/Zero using nested ternary.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){ long long x; if(!(cin>>x)) return 0; cout<<(x>0? "Positive": (x<0? "Negative":"Zero"))<<"\\n"; }`,
          hints: ['Use nested ternary', 'Mind parentheses'],
          hiddenTests: [
            { input: '5', expected: 'Positive' },
            { input: '-1', expected: 'Negative' },
            { input: '0', expected: 'Zero' }
          ]
        },
        completed: false
      },
      {
        id: 'functions-ref',
        title: 'Functions and Pass-by-Reference',
        content: `Pass-by-reference modifies caller; prefer const& for read-only large args.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
void swapRef(int& a,int& b){ int t=a; a=b; b=t; }
int main(){ int x=2,y=7; swapRef(x,y); cout<<x<<" "<<y<<"\\n"; }`,
        exercise: {
          language: 'cpp',
          question: 'Write incAll(a,b,c) to increment three ints by 1 via references; print them.',
          solution: `#include <bits/stdc++.h>
using namespace std;
void incAll(int& a,int& b,int& c){ a++; b++; c++; }
int main(){ int a,b,c; if(!(cin>>a>>b>>c)) return 0; incAll(a,b,c); cout<<a<<" "<<b<<" "<<c<<"\\n"; }`,
          hints: ['Use & in parameters', 'Print with spaces'],
          hiddenTests: [
            { input: '1 2 3', expected: '2 3 4' },
            { input: '-1 0 10', expected: '0 1 11' }
          ]
        },
        completed: false
      },
      {
        id: 'recursion-basics',
        title: 'Recursion Basics',
        content: `Define base cases; memoize to avoid recomputation.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
long long fact(int n){ return n<=1?1:n*fact(n-1); }
int main(){ cout<<fact(5)<<"\\n"; }`,
        exercise: {
          language: 'cpp',
          question: 'Read n; print nth Fibonacci (0-indexed) using memoized recursion (n<=50).',
          solution: `#include <bits/stdc++.h>
using namespace std;
long long dp[55];
long long fib(int n){ if(n<=1) return n; long long& r=dp[n]; if(r) return r; return r=fib(n-1)+fib(n-2); }
int main(){ int n; if(!(cin>>n)) return 0; memset(dp,0,sizeof(dp)); cout<<fib(n)<<"\\n"; }`,
          hints: ['Use dp array', 'Base cases 0/1'],
          hiddenTests: [
            { input: '0', expected: '0' },
            { input: '1', expected: '1' },
            { input: '10', expected: '55' },
            { input: '50', expected: '12586269025' }
          ]
        },
        completed: false
      },
      {
        id: 'arrays-vectors',
        title: 'Arrays and Vectors',
        content: `Prefer std::vector; contiguous, random-access; dedupe via sort+unique.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){ int n; cin>>n; vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; sort(a.begin(),a.end()); for(int x:a) cout<<x<<" "; cout<<"\\n"; }`,
        exercise: {
          language: 'cpp',
          question:
            'Read n then n integers; print second smallest distinct or NA.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){ int n; if(!(cin>>n)) return 0; vector<long long> a(n); for(int i=0;i<n;i++) cin>>a[i]; sort(a.begin(),a.end()); a.erase(unique(a.begin(),a.end()),a.end()); if(a.size()<2) cout<<"NA\\n"; else cout<<a[1]<<"\\n"; }`,
          hints: ['Use unique', 'Check size'],
          hiddenTests: [
            { input: '5\n1 2 2 3 3', expected: '2' },
            { input: '3\n5 5 5', expected: 'NA' },
            { input: '4\n-1 0 1 2', expected: '0' }
          ]
        },
        completed: false
      },
      {
        id: 'strings',
        title: 'String Processing',
        content: `std::string with algorithms; use getline to read full lines; tolower for case-insensitive ops.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){ string s="abracadabra"; cout<<count(s.begin(),s.end(),'a')<<"\\n"; }`,
        exercise: {
          language: 'cpp',
          question: 'Read a line; print vowel count (case-insensitive).',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){ string s; getline(cin,s); if(s.empty()) getline(cin,s); int c=0; for(char ch:s){ char t=tolower((unsigned char)ch); if(t=='a'||t=='e'||t=='i'||t=='o'||t=='u') c++; } cout<<c<<"\\n"; }`,
          hints: ['Use getline', 'tolower'],
          hiddenTests: [
            { input: 'Hello World', expected: '3' },
            { input: 'AEIOU', expected: '5' },
            { input: 'xyz', expected: '0' }
          ]
        },
        completed: false
      }
    ]
  },

  {
    id: 'control-structures',
    title: 'Control Structures',
    description: 'Master conditional statements, loops, switch, and program flow control.',
    totalLessons: 4,
    completedLessons: 0,
    lessons: [
      {
        id: 'if-else',
        title: 'If-Else Statements',
        content: `Conditional statements allow your program to make decisions...`,
        codeExample: `#include <iostream>
using namespace std;

int main() {
    int score; cin>>score;
    if (score >= 90) cout << "Grade: A\\n";
    else if (score >= 80) cout << "Grade: B\\n";
    else if (score >= 70) cout << "Grade: C\\n";
    else if (score >= 60) cout << "Grade: D\\n";
    else cout << "Grade: F\\n";
    return 0;
}`,
        exercise: {
          language: 'cpp',
          question: 'Check if a number is positive, negative, or zero.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){ long long x; if(!(cin>>x)) return 0; if(x>0) cout<<"The number is positive."<<"\\n"; else if(x<0) cout<<"The number is negative."<<"\\n"; else cout<<"The number is zero."<<"\\n"; }`,
          hints: ['Compare to 0', 'Print exact lines'],
          hiddenTests: [
            { input: '5', expected: 'The number is positive.' },
            { input: '-3', expected: 'The number is negative.' },
            { input: '0', expected: 'The number is zero.' }
          ]
        },
        completed: false
      },
      {
        id: 'for-while-do',
        title: 'For, While, and Do-While',
        content: `Use for, while, do-while appropriately.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){ int i=0; do{ cout<<i<<" "; i++; }while(i<3); cout<<"\\n"; }`,
        exercise: {
          language: 'cpp',
          question: 'Read n; print n..1 separated by spaces.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){ long long n; if(!(cin>>n)) return 0; for(long long i=n;i>=1;i--){ cout<<i; if(i>1) cout<<" "; } cout<<"\\n"; }`,
          hints: ['Reverse loop', 'Spacing'],
          hiddenTests: [
            { input: '1', expected: '1' },
            { input: '5', expected: '5 4 3 2 1' }
          ]
        },
        completed: false
      },
      {
        id: 'nested-loops',
        title: 'Nested Loops (Patterns)',
        content: `Practice 2D iteration with simple patterns.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){ int n=3; for(int i=1;i<=n;i++){ for(int j=1;j<=i;j++) cout<<"*"; cout<<"\\n"; } }`,
        exercise: {
          language: 'cpp',
          question: 'Read n; print right triangle with #.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){ int n; if(!(cin>>n)) return 0; for(int i=1;i<=n;i++){ for(int j=1;j<=i;j++) cout<<"#"; cout<<"\\n"; } }`,
          hints: ['Nested loops', 'Newline each row'],
          hiddenTests: [
            { input: '1', expected: '#' },
            { input: '3', expected: `#\n##\n###` }
          ]
        },
        completed: false
      },
      {
        id: 'switch-stmt-2',
        title: 'Switch Practice',
        content: `Further practice with switch and validation.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){ int x; cin>>x; switch(x){case 0: cout<<"zero\\n"; break; default: cout<<"non-zero\\n"; } }`,
        exercise: {
          language: 'cpp',
          question: 'Read digit 0..9; print its English word else Invalid.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){
  int d; if(!(cin>>d)) return 0;
  const char* words[]={"Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"};
  if(d>=0 && d<=9) cout<<words[d]<<"\\n"; else cout<<"Invalid\\n";
}`,
          hints: ['Array lookup', 'Bounds check'],
          hiddenTests: [
            { input: '0', expected: 'Zero' },
            { input: '9', expected: 'Nine' },
            { input: '10', expected: 'Invalid' }
          ]
        },
        completed: false
      }
    ]
  },

  {
    id: 'stl',
    title: 'STL and Algorithms',
    description: 'Work with standard containers and algorithms: sort, maps, sets, and custom comparators.',
    totalLessons: 3,
    completedLessons: 0,
    lessons: [
      {
        id: 'sorting-custom',
        title: 'Sorting and Custom Comparators',
        content: `std::sort with comparator; stable_sort to preserve equal-order.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){
  vector<pair<int,string>> v={{2,"b"},{1,"a"},{2,"a"}};
  sort(v.begin(), v.end(), [](const auto& A, const auto& B){
    if(A.first!=B.first) return A.first < B.first;
    return A.second < B.second;
  });
  for(auto& p: v) cout<<p.first<<":"<<p.second<<" ";
  cout<<"\\n";
}`,
        exercise: {
          language: 'cpp',
          question: 'Sort words by length then lexicographically; print one per line.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){
  int n; if(!(cin>>n)) return 0;
  vector<string> a(n);
  for(int i=0;i<n;i++) cin>>a[i];
  stable_sort(a.begin(), a.end(), [](const string& A, const string& B){
    if(A.size()!=B.size()) return A.size()<B.size();
    return A < B;
  });
  for(auto& s: a) cout<<s<<"\\n";
  return 0;
}`,
          hints: ['Compare by size first', 'Then lexicographically'],
          hiddenTests: [
            { input: '5\na bb ccc aa b', expected: `a b aa bb ccc` },
            { input: '3\nxyz x xx', expected: `x xx xyz` }
          ]
        },
        completed: false
      },
      {
        id: 'maps-frequency',
        title: 'Maps and Frequency Counting',
        content: `Use std::map for ordered key output; unordered_map for speed.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){ unordered_map<int,int> f; vector<int> v={1,2,2}; for(int x:v) f[x]++; }`,
        exercise: {
          language: 'cpp',
          question: 'Read n then n integers; print value and frequency ascending by value.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){
  int n; if(!(cin>>n)) return 0;
  map<long long,int> freq;
  for(int i=0;i<n;i++){ long long x; cin>>x; freq[x]++; }
  for(auto& [k,c]: freq) cout<<k<<" "<<c<<"\\n";
  return 0;
}`,
          hints: ['Use map to keep keys sorted'],
          hiddenTests: [
            { input: '5\n1 2 2 3 1', expected: `1 2\n2 2\n3 1` },
            { input: '3\n10 10 10', expected: `10 3` }
          ]
        },
        completed: false
      },
      {
        id: 'sets-uniqueness',
        title: 'Sets and Uniqueness',
        content: `std::set stores unique ordered items; unordered_set for faster average inserts.`,
        codeExample: `#include <bits/stdc++.h>
using namespace std;
int main(){ set<int> s={3,1,2,2}; for(int x:s) cout<<x<<" "; cout<<"\\n"; }`,
        exercise: {
          language: 'cpp',
          question: 'Read n then n strings; print the count of unique strings.',
          solution: `#include <bits/stdc++.h>
using namespace std;
int main(){
  int n; if(!(cin>>n)) return 0;
  unordered_set<string> st;
  while(n--){ string s; cin>>s; st.insert(s); }
  cout<<st.size()<<"\\n";
  return 0;
}`,
          hints: ['Use unordered_set', 'st.size() is distinct count'],
          hiddenTests: [
            { input: '5\na a b c c', expected: '3' },
            { input: '3\nx y z', expected: '3' }
          ]
        },
        completed: false
      }
    ]
  }
];

// Progress tracking helpers
export function updateLessonProgress(
  sectionId: string,
  lessonId: string,
  completed: boolean
) {
  const section = cppLearningContent.find((s) => s.id === sectionId);
  if (section) {
    const lesson = section.lessons.find((l) => l.id === lessonId);
    if (lesson) {
      lesson.completed = completed;
      section.completedLessons = section.lessons.filter((l) => l.completed).length;
    }
  }
}

export function getOverallProgress() {
  const totalLessons = cppLearningContent.reduce(
    (sum, section) => sum + section.totalLessons,
    0
  );
  const completedLessons = cppLearningContent.reduce(
    (sum, section) => sum + section.completedLessons,
    0
  );
  return Math.round((completedLessons / totalLessons) * 100);
}
