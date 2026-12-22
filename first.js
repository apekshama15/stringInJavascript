//nos of vowels in a string

let str = "Hello World";
let count = 0;

for (let i = 0; i < str.length; i++) {
    if ("aeiouAEIOU".includes(str[i])) {
        count++;
    }
}

console.log("Number of vowels:", count);


//check palindrome

let str1 = "madam";
let reverse = "";

for (let i = str1.length - 1; i >= 0; i--) {
    reverse += str1[i];
}

if (str1 === reverse) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");

}


//extract first word from a string
let str2 = "Hello everyone welcome";

let word = str2.split(" ")[0];

console.log(word);


//replace all spaces with hyphen

let str3 = "Hello JavaScript World";

let result = str3.replaceAll(" ", "-");

console.log(result);



//split a string into words
let str4 = "I love JavaScript";

let words = str4.split(" ");

console.log(words);

//capitalize first letter of each word in a string
let str5 = "hello world javascript";

let words1 = str5.split(" ");

for (let i = 0; i < words1.length; i++) {
    words1[i] = words1[i][0].toUpperCase() + words1[i].slice(1);
}

console.log(words1.join(" "));

//reverse a string
let str6 = "hello";
let rev = "";

for (let i = str6.length - 1; i >= 0; i--) {
    rev += str6[i];
}

console.log(rev);


//count occurrences of a character in a string

let str7 = "banana";
let ch = "a";
let count1 = 0;

for (let i = 0; i < str7.length; i++) {
    if (str7[i] === ch) {
        count1++;
    }
}

console.log("Occurrences:", count1);


//remove special characters from a string
let str8 = "Hello@123 World!";

let res = str8.replace(/[^a-zA-Z0-9]/g, "");

console.log(res);



//check if first and last character of a string are same

let str9 = "hello";

if (str9.length > 0 && str9[0] === str9[str9.length - 1]) {
    console.log("Same character");
} else {
    console.log("Different character");
}



//capitalize first letter of a string
let str_ = "hello WORLD";

let result_ = str_[0].toUpperCase() + str_.slice(1).toLowerCase();

console.log(result_);