// 125. Valid palindrome
// A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

// Given a string s, return true if it is a palindrome, or false otherwise.

// Example 1:
// Input: s = "A man, a plan, a canal: Panama"
// Output: true
// Explanation: "amanaplanacanalpanama" is a palindrome.

// Example 2:
// Input: s = "race a car"
// Output: false
// Explanation: "raceacar" is not a palindrome.

// Example 3:
// Input: s = " "
// Output: true
// Explanation: s is an empty string "" after removing non-alphanumeric characters.
// Since an empty string reads the same forward and backward, it is a palindrome.

// Constraints:
// 1 <= s.length <= 2 * 105
// s consists only of printable ASCII characters.

function isPalindrome(s: string): boolean {
  // removes all non-number non-alphanumeric chars and makes lowerscase
  const rawString = s.replace(/[^0-9a-z-A-Z]/g, "").toLowerCase();
  let reversed = "";

  // reverses raw string to compare if it's a palindrome
  for (let i = rawString.length - 1; i >= 0; i--) {
    reversed += rawString[i];
  }

  return reversed === rawString;
}
