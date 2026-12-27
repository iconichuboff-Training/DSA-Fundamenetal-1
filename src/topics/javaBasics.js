const code = `public class Main {
    public static void main(String[] args) {
        int age = 20;
        double gpa = 8.7;
        String name = "Asha";
        boolean passed = true;
        System.out.println(name + " is " + age);
    }
}`;

export default {
  id: 'java-basics',
  title: 'Java Basics & Memory Boxes',
  shortTitle: 'Java Basics',
  group: '1. Java Fundamentals',
  visualType: 'java-basics',
  description: 'Class structure, main(), primitive types, String, and console output.',
  code,
  autoPlayMs: 2200,
  steps: [
    {
      title: 'Program Blueprint (class)',
      explanation: 'Every Java program lives inside a class block matching its file name.',
      line: 1,
      state: {
        phase: 'class',
        vars: [],
        consoleLines: [],
        activeVar: null,
        highlightBadge: 'class Main',
      },
    },
    {
      title: 'Entry Point (main method)',
      explanation: 'Execution always starts at the first line inside main(String[] args).',
      line: 2,
      state: {
        phase: 'main',
        vars: [],
        consoleLines: [],
        activeVar: null,
        highlightBadge: 'Execution Starts Here',
      },
    },
    {
      title: 'Create int Variable',
      explanation: 'Allocates a 4-byte integer box named age and stores 20 inside it.',
      line: 3,
      state: {
        phase: 'vars',
        vars: [
          { name: 'age', type: 'int', value: '20', size: '4 bytes', color: 'sky' },
        ],
        consoleLines: [],
        activeVar: 'age',
      },
    },
    {
      title: 'Create double Variable',
      explanation: 'Allocates an 8-byte decimal box named gpa and stores 8.7.',
      line: 4,
      state: {
        phase: 'vars',
        vars: [
          { name: 'age', type: 'int', value: '20', size: '4 bytes', color: 'sky' },
          { name: 'gpa', type: 'double', value: '8.7', size: '8 bytes', color: 'amber' },
        ],
        consoleLines: [],
        activeVar: 'gpa',
      },
    },
    {
      title: 'Create String Variable',
      explanation: 'Stores a reference pointing to the text object "Asha" in memory.',
      line: 5,
      state: {
        phase: 'vars',
        vars: [
          { name: 'age', type: 'int', value: '20', size: '4 bytes', color: 'sky' },
          { name: 'gpa', type: 'double', value: '8.7', size: '8 bytes', color: 'amber' },
          { name: 'name', type: 'String', value: '"Asha"', size: 'ref', color: 'violet' },
        ],
        consoleLines: [],
        activeVar: 'name',
      },
    },
    {
      title: 'Create boolean Variable',
      explanation: 'Allocates a true/false flag box named passed set to true.',
      line: 6,
      state: {
        phase: 'vars',
        vars: [
          { name: 'age', type: 'int', value: '20', size: '4 bytes', color: 'sky' },
          { name: 'gpa', type: 'double', value: '8.7', size: '8 bytes', color: 'amber' },
          { name: 'name', type: 'String', value: '"Asha"', size: 'ref', color: 'violet' },
          { name: 'passed', type: 'boolean', value: 'true', size: '1 bit', color: 'emerald' },
        ],
        consoleLines: [],
        activeVar: 'passed',
      },
    },
    {
      title: 'Print to Output Console',
      explanation: 'Reads name ("Asha") and age (20), joins them, and prints to the screen.',
      line: 7,
      state: {
        phase: 'print',
        vars: [
          { name: 'age', type: 'int', value: '20', size: '4 bytes', color: 'sky' },
          { name: 'gpa', type: 'double', value: '8.7', size: '8 bytes', color: 'amber' },
          { name: 'name', type: 'String', value: '"Asha"', size: 'ref', color: 'violet' },
          { name: 'passed', type: 'boolean', value: 'true', size: '1 bit', color: 'emerald' },
        ],
        consoleLines: ['Asha is 20'],
        activeVar: 'name',
        secondaryActiveVar: 'age',
        expression: '"Asha" + " is " + 20',
      },
    },
    {
      title: 'Program Complete',
      explanation: 'Reached the closing brace of main(); the program ends cleanly.',
      line: 8,
      state: {
        phase: 'done',
        vars: [
          { name: 'age', type: 'int', value: '20', size: '4 bytes', color: 'sky' },
          { name: 'gpa', type: 'double', value: '8.7', size: '8 bytes', color: 'amber' },
          { name: 'name', type: 'String', value: '"Asha"', size: 'ref', color: 'violet' },
          { name: 'passed', type: 'boolean', value: 'true', size: '1 bit', color: 'emerald' },
        ],
        consoleLines: ['Asha is 20', 'Process finished with exit code 0'],
        activeVar: null,
      },
    },
  ],
};
