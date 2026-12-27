const STR = 'HELLO JAVA';

const code = `String s = "HELLO JAVA";
int len = s.length();                 // 10
char ch = s.charAt(4);                // 'O'
String up = s.toUpperCase();          // "HELLO JAVA"
String low = s.toLowerCase();         // "hello java"
String sub = s.substring(6, 10);      // "JAVA"
boolean eq = s.equals("HELLO JAVA");  // true
boolean has = s.contains("JAVA");     // true`;

export default {
  id: 'string-functions',
  title: 'Simple String Functions',
  shortTitle: 'String Functions',
  group: '5. Strings',
  visualType: 'string-functions',
  description: 'Character-index grid demonstrating core Java String methods.',
  code,
  autoPlayMs: 2400,
  steps: [
    {
      title: 'Character-Index Grid',
      explanation: 'A String stores characters at indices 0 to 9 (including the space at 5).',
      line: 1,
      state: {
        text: STR,
        activeIndices: [],
        methodCall: 'String s = "HELLO JAVA"',
        result: '10 characters (0–9)',
        resultType: 'info',
      },
    },
    {
      title: 's.length()',
      explanation: 'Counts every character including spaces — returns 10.',
      line: 2,
      state: {
        text: STR,
        activeIndices: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
        methodCall: 's.length()',
        result: '10',
        resultType: 'number',
        note: 'Space at index 5 counts as 1 character!',
      },
    },
    {
      title: 's.charAt(4)',
      explanation: 'Returns the single character stored at index 4, which is \'O\'.',
      line: 3,
      state: {
        text: STR,
        activeIndices: [4],
        methodCall: 's.charAt(4)',
        result: "'O'",
        resultType: 'char',
        note: 'Zero-based: H=0, E=1, L=2, L=3, O=4',
      },
    },
    {
      title: 's.toUpperCase()',
      explanation: 'Returns a new String with all letters converted to UPPERCASE.',
      line: 4,
      state: {
        text: STR,
        displayText: 'HELLO JAVA',
        activeIndices: [0, 1, 2, 3, 4, 6, 7, 8, 9],
        methodCall: 's.toUpperCase()',
        result: '"HELLO JAVA"',
        resultType: 'string',
        note: 'Strings are immutable — s itself never changes.',
      },
    },
    {
      title: 's.toLowerCase()',
      explanation: 'Returns a new String with every letter converted to lowercase.',
      line: 5,
      state: {
        text: STR,
        displayText: 'hello java',
        activeIndices: [0, 1, 2, 3, 4, 6, 7, 8, 9],
        methodCall: 's.toLowerCase()',
        result: '"hello java"',
        resultType: 'string',
        note: 'Useful for case-insensitive comparisons.',
      },
    },
    {
      title: 's.substring(6, 10)',
      explanation: 'Slices from start=6 (inclusive) up to end=10 (exclusive) → "JAVA".',
      line: 6,
      state: {
        text: STR,
        activeIndices: [6, 7, 8, 9],
        rangeMarker: { start: 6, end: 10 },
        methodCall: 's.substring(6, 10)',
        result: '"JAVA"',
        resultType: 'string',
        note: 'Length = end − start = 10 − 6 = 4 characters.',
      },
    },
    {
      title: 's.equals("HELLO JAVA")',
      explanation: 'Checks exact character-by-character match (case-sensitive) → true.',
      line: 7,
      state: {
        text: STR,
        activeIndices: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
        methodCall: 's.equals("HELLO JAVA")',
        result: 'true',
        resultType: 'boolean-true',
        note: 'Always use .equals(), not ==, to compare String text!',
      },
    },
    {
      title: 's.contains("JAVA")',
      explanation: 'Checks if "JAVA" appears anywhere inside s → true.',
      line: 8,
      state: {
        text: STR,
        activeIndices: [6, 7, 8, 9],
        methodCall: 's.contains("JAVA")',
        result: 'true',
        resultType: 'boolean-true',
        note: 's.contains("Python") would return false.',
      },
    },
  ],
};
