let str = "I am learning javascripts";

// 1. Length
console.log("Length:", str.length);

// 2. Convert case
console.log("Uppercase:", str.toUpperCase());
console.log("Lowercase:", str.toLowerCase());

// 3. Find position
console.log("Index of 'learning':", str.indexOf("learning"));
console.log("Last index of 'a':", str.lastIndexOf("a"));

// 4. Extract parts
console.log("Slice (0,4):", str.slice(0, 4));
console.log("Substring (5,13):", str.substring(5, 13));

// 5. Replace text
console.log("Replace:", str.replace("javascripts", "JavaScript"));

// 6. Check text
console.log("Includes 'am':", str.includes("am"));
console.log("Starts with 'I':", str.startsWith("I"));
console.log("Ends with 's':", str.endsWith("s"));

// 7. Split into array
console.log("Split:", str.split(" "));

// 8. Character access
console.log("charAt(2):", str.charAt(2));
console.log("Using index [2]:", str[2]);

// 9. Repeat string
console.log("Repeat:", str.repeat(2));

// 10. Trim (extra spaces example)
let text = "   hello world   ";
console.log("Trim:", text.trim());

// 11. Concatenation
let newStr = str.concat(" is fun!");
console.log("Concat:", newStr);

// 12. Pad start & end
let num = "5";
console.log("PadStart:", num.padStart(3, "0"));
console.log("PadEnd:", num.padEnd(3, "0"));