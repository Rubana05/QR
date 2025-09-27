export interface Track {
  id: string;
  title: string;
  description: string;
  problems: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  color: string;
  icon: string;
  href: string;
}

export const tracks: Track[] = [
  {
    id: 'cpp',
    title: 'C++',
    description: 'Master the fundamentals of C++ programming with comprehensive practice problems.',
    problems: 156,
    difficulty: 'Beginner',
    color: 'bg-blue-500',
    icon: '++',
    href: '/practice/cpp'
  },
  {
    id: 'python',
    title: 'Python',
    description: 'Learn Python programming from basics to advanced concepts.',
    problems: 142,
    difficulty: 'Beginner',
    color: 'bg-green-500',
    icon: 'Py',
    href: '/practice/python'
  },
  {
    id: 'java',
    title: 'Java',
    description: 'Comprehensive Java programming track with object-oriented concepts.',
    problems: 128,
    difficulty: 'Intermediate',
    color: 'bg-orange-500',
    icon: 'J',
    href: '/practice/java'
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    description: 'Modern JavaScript programming for web development.',
    problems: 98,
    difficulty: 'Beginner',
    color: 'bg-yellow-500',
    icon: 'JS',
    href: '/practice/javascript'
  },
  {
    id: 'rust',
    title: 'Rust',
    description: 'Systems programming with Rust for performance and safety.',
    problems: 67,
    difficulty: 'Advanced',
    color: 'bg-red-500',
    icon: 'Rs',
    href: '/practice/rust'
  },
  {
    id: 'go',
    title: 'Go',
    description: 'Efficient concurrent programming with Google\'s Go language.',
    problems: 84,
    difficulty: 'Intermediate',
    color: 'bg-cyan-500',
    icon: 'Go',
    href: '/practice/go'
  },
  {
    id: 'kotlin',
    title: 'Kotlin',
    description: 'Modern programming language for Android and backend development.',
    problems: 72,
    difficulty: 'Intermediate',
    color: 'bg-purple-500',
    icon: 'Kt',
    href: '/practice/kotlin'
  },
  {
    id: 'swift',
    title: 'Swift',
    description: 'Apple\'s powerful programming language for iOS development.',
    problems: 56,
    difficulty: 'Intermediate',
    color: 'bg-pink-500',
    icon: 'Sw',
    href: '/practice/swift'
  }
];