// Solution by Jasur Umerzakov

// 20. Valid Parentheses
// Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

// An input string is valid if:

// Open brackets must be closed by the same type of brackets.
// Open brackets must be closed in the correct order.
// Every close bracket has a corresponding open bracket of the same type.

// Example 1:
// Input: s = "()"
// Output: true

// Example 2:
// Input: s = "()[]{}"
// Output: true

// Example 3:
// Input: s = "(]"
// Output: false

// Example 4:
// Input: s = "([])"
// Output: true

// Example 5:
// Input: s = "([)]"
// Output: false

function isValid(s: string): boolean {
  const stack: string[] = [];

  const brackets: Record<string, string> = {
    "[": "]",
    "(": ")",
    "{": "}",
  };

  const symbols: string[] = Array.from(s);

  const openBrackets = Object.keys(brackets);
  const closedBrackets = Object.values(brackets);

  for (let bracket of symbols) {
    if (openBrackets.includes(bracket)) {
      stack.push(bracket);
    } else if (
      closedBrackets.includes(bracket) &&
      bracket === brackets[stack[stack.length - 1]]
    ) {
      stack.pop();
    } else {
      return false;
    }
  }

  return stack.length === 0;
}
