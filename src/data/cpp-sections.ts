// src/data/cp-section.ts

export interface CppSection {
  id: string;
  title: string;
  description: string;
  lessons: number;
  completed?: number;
}

export const cppSections: CppSection[] = [
  {
    id: 'basics',
    title: 'C++ Basics',
    description:
      'Learn the fundamentals of C++ including variables, data types, operators, control structures, and basic I/O.',
    lessons: 12,
    completed: 0
  },
  {
    id: 'arrays-strings',
    title: 'Arrays and Strings',
    description:
      'Master array manipulation, string operations, and common algorithms.',
    lessons: 6, // adjust to your target; current content has arrays-vectors + strings in Basics
    completed: 0
  },
  {
    id: 'functions',
    title: 'Functions and Recursion',
    description:
      'Understand functions, parameter passing, references, and recursion with memoization.',
    lessons: 2, // functions-ref + recursion-basics in Basics
    completed: 0
  },
  {
    id: 'oop',
    title: 'Object-Oriented Programming',
    description:
      'Classes, methods, constructors, encapsulation, and operator overloading.',
    lessons: 3, // classes-methods, constructors-encap, operator-overload
    completed: 0
  },
  {
    id: 'stl',
    title: 'Standard Template Library',
    description:
      'Vectors, sets, maps, sorting, and custom comparators with STL algorithms.',
    lessons: 3, // sorting-custom, maps-frequency, sets-uniqueness
    completed: 0
  },
  {
    id: 'control-structures',
    title: 'Control Structures',
    description:
      'If/else, loops, nested loops, and switch-based branching.',
    lessons: 4,
    completed: 0
  },
  {
    id: 'advanced',
    title: 'Advanced Concepts',
    description:
      'Memory management, RAII, smart pointers, and formatting best practices.',
    lessons: 2, // dynamic-memory, constants-io (introductory advanced)
    completed: 0
  }
];

export const cppStats = {
  lessons: cppSections.reduce((sum, s) => sum + s.lessons, 0),
  hours: '12-15',
  problems: 156,
  learners: '45K+',
  level: 'Beginner to Advanced'
};
