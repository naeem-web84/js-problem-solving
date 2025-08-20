// Problem 1: Reverse a String 
function reverseString(text) {
  let reversedText = "";
  for (let i = text.length - 1; i >= 0; i--) {
    reversedText += text[i];
  }
  return reversedText;
}
console.log("Problem 1:", reverseString("hello")); // "olleh"

 
// Problem 2: Count Vowels in a String 
function countVowels(word) {
  let vowels = "aeiouAEIOU";
  let totalVowels = 0;

  for (let letter of word) {
    if (vowels.includes(letter)) {
      totalVowels++;
    }
  }
  return totalVowels;
}
console.log("Problem 2:", countVowels("programming")); // 3


// Problem 3: Check for Palindrome
 function isPalindrome(word) {
  let reversedWord = reverseString(word); // reuse Problem 1
  return word === reversedWord;
}
console.log("Problem 3:", isPalindrome("madam")); // true
console.log("Problem 3:", isPalindrome("hello")); // false

 
// Problem 4: Find the Maximum Number 
function findMaximum(numbers) {
  let maxNumber = numbers[0];

  for (let num of numbers) {
    if (num > maxNumber) {
      maxNumber = num;
    }
  }
  return maxNumber;
}
console.log("Problem 4:", findMaximum([5, 1, 9, 3])); // 9

 
// Problem 5: Remove Duplicates from an Array 
function removeDuplicates(numbers) {
  let uniqueNumbers = [];

  for (let num of numbers) {
    if (!uniqueNumbers.includes(num)) {
      uniqueNumbers.push(num);
    }
  }
  return uniqueNumbers;
}
console.log("Problem 5:", removeDuplicates([1, 2, 2, 3, 4, 4])); // [1, 2, 3, 4]


 // Problem 6: Sum of All Numbers in an Array
 function sumOfNumbers(numbers) {
  let total = 0;

  for (let num of numbers) {
    total += num;
  }
  return total;
}
console.log("Problem 6:", sumOfNumbers([1, 2, 3, 4])); // 10


 // Problem 7: Find Even Numbers in an Array
 function getEvenNumbers(numbers) {
  let evenNumbers = [];

  for (let num of numbers) {
    if (num % 2 === 0) {
      evenNumbers.push(num);
    }
  }
  return evenNumbers;
}
console.log("Problem 7:", getEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]


 
// Problem 8: Capitalize First Letter of Each Word
 function capitalizeWords(sentence) {
  let words = sentence.split(" ");
  let capitalizedWords = [];

  for (let word of words) {
    if (word.length > 0) {
      let firstLetter = word[0].toUpperCase();
      let restLetters = word.slice(1);
      capitalizedWords.push(firstLetter + restLetters);
    }
  }
  return capitalizedWords.join(" ");
}
console.log("Problem 8:", capitalizeWords("hello world")); // "Hello World"


 // Problem 9: Find the Factorial of a Number
 function factorial(number) {
  let result = 1;

  for (let i = 2; i <= number; i++) {
    result *= i;
  }
  return result;
}
console.log("Problem 9:", factorial(5)); // 120


 // Problem 10: PingPong Challenge
 function pingPongGame() {
  let result = [];

  for (let i = 1; i <= 20; i++) {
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
console.log("Problem 10:", pingPongGame().join(", "));
