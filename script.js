
// Get input and result elements
function getInput() {
    return document.getElementById("inputpara").value;
}

function showResult(value) {
    document.getElementById("result").innerText = value;
}

// 1. Count Vowels
function countVowels() {
    let str = getInput();
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if ("aeiouAEIOU".includes(str[i])) {
            count++;
        }
    }

    showResult("Total Vowels: " + count);
}

// 2. Check Palindrome
function checkPalindrome() {
    let str = getInput();
    let reverse = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reverse += str[i];
    }

    if (str.toLowerCase() === reverse.toLowerCase()) {
        showResult("String is Palindrome");
    } else {
        showResult("String is Not Palindrome");
    }
}

// 3. Extract First Word
function firstWord() {
    let str = getInput();
    let words = str.trim().split(/\s+/);

    showResult("First Word: " + words[0]);
}

// 4. Replace Spaces with Hyphens
function replaceSpaces() {
    let str = getInput();

    let result = str.replaceAll(" ", "-");

    showResult(result);
}

// 5. Split String into Words
function splitWords() {
    let str = getInput();

    let words = str.trim().split(/\s+/);

    showResult(words.join(", "));
}

// 6. Convert First Letter of Each Word to Uppercase
function titleCase() {
    let str = getInput();

    let words = str.toLowerCase().split(" ");

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > 0) {
            words[i] = words[i][0].toUpperCase() +
                       words[i].slice(1);
        }
    }

    showResult(words.join(" "));
}

// 7. Reverse String Manually
function reverseString() {
    let str = getInput();
    let reverse = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reverse += str[i];
    }

    showResult(reverse);
}

// 8. Count Occurrences of Character
function countCharacter() {
    let str = getInput();
    let ch = document.getElementById("character").value;
    let count = 0;

    if (ch === "") {
        showResult("Please enter a character");
        return;
    }

    for (let i = 0; i < str.length; i++) {
        if (str[i] === ch) {
            count++;
        }
    }

    showResult("Character Occurrences: " + count);
}

// 9. Remove Non-Alphanumeric Characters
function removeSpecial() {
    let str = getInput();

    let result = str.replace(/[^a-zA-Z0-9]/g, "");

    showResult(result);
}

// 10. Check First and Last Character
function sameCharacter() {
    let str = getInput();

    if (str.length === 0) {
        showResult("Please enter a string");
    }
    else if (str[0] === str[str.length - 1]) {
        showResult("First and Last Characters are Same");
    }
    else {
        showResult("First and Last Characters are Different");
    }
}

// 11. Capitalize String
function capitalize() {
    let str = getInput();

    if (str.length === 0) {
        showResult("Please enter a string");
        return;
    }

    let result = str[0].toUpperCase() +
                 str.slice(1).toLowerCase();

    showResult(result);
}

// 12. Convert to Lowercase
function lowerCase() {
    let str = getInput();

    let result = str.toLowerCase();

    showResult(result);
}
