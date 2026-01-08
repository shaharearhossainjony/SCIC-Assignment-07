// Problem 1: Reverse a String

function ReverseString(str) {
  const string = str;
  const splitString = string.split("");
  const reverseSplitString = splitString.reverse();
  const joinReverseString = reverseSplitString.join("");

  return joinReverseString;
}

// Problem 2: Count Vowels in a String

function vowelsCounter(str) {
  let numberOfVowels = 0;
  const lowerCaseOfString = str.toLowerCase();
  const vowels = "aeiou";

  for (const char of lowerCaseOfString) {
    if (vowels.includes(char)) {
      numberOfVowels++;
    }
  }

  return numberOfVowels;
}

// Problem 3: Check for Palindrome

function checkPalindrome(str) {
  const lowerCaseString = str.toLowerCase();
  const string = lowerCaseString;
  const splitString = string.split("");
  const reverseSplitString = splitString.reverse();
  const joinReverseString = reverseSplitString.join("");

  return lowerCaseString === joinReverseString;
}

// Problem 4: Find the Maximum Number
function maximumNumber(arr) {
  const numbers = arr;
  const maxNumber = Math.max(...numbers);

  return maxNumber;
}

// Problem 5: Remove Duplicates from an Array

function removeDuplicate(arr) {
  const afterRemovalDuplicate = [];

  for (let i = 0; i < arr.length; i++) {
    if (!afterRemovalDuplicate.includes(arr[i])) {
      afterRemovalDuplicate.push(arr[i]);
    }
  }

  return afterRemovalDuplicate;
}

// Problem 6: Sum of All Numbers in an Array

function sumOfNum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }
  return sum;
}

// Problem 7: Find Even Numbers in an Array

function evenNumbers(arr) {
  let evenNumsArray = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
      evenNumsArray.push(arr[i]);
    }
  }
  return evenNumsArray;
}

// Problem 8: Capitalize First Letter of Each Word

function makeCapitalize(str) {
  const tempWords = str.split(" ");

  const capitalWords = tempWords.map((word) => {
    return word[0].toUpperCase() + word.slice(1);
  });

  const finalWords = capitalWords.join(" ");

  return finalWords;
}

// Problem 9: Find the Factorial of a Number

function makeFactorial(number) {
  if (number < 0) {
    return;
  }
  let factorial = 1;

  for (let i = 1; i <= number; i++) {
    factorial = factorial * i;
  }
  return factorial;
}

// Problem 10: PingPong Challenge

function pingPong(number) {
  let result = [];
  for (let i = 1; i <= number; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("PingPong");
    } else if (i % 3 === 0) {
      result.push("Ping");
    } else if (i % 5 === 0) {
      result.push("Pong");
    } else {
      result.push(i);
    }
  }

  return result;
}
