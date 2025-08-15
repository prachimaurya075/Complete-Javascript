let content = "";
let i;
for (i = 1; i < 1000; i++) {
    if (i === 6) {
        break;
    }
    content += "Prachi" + i + "\n"
}
console.log(content);

// Create Empty Strign with Single Quotes

let srt1 ='';

console.log("Empty String with single quotes: "+ srt1); 


// Create Empty Strign with Double Quotes
let srt2 ='';

console.log("Empty String with single quotes: "+ srt2); 

// multiple strings line

let str =`
I love my self
and Iam a Intelligent girl
Iam always happy with my mom and dad`

console.log(str)


// You can find the length of a string using the length property.


let str3 ="Prachi maurya"
let len = str3.length;
console.log(str3.length)

// You can combine two or more strings using + Operator.


let str4="Prachi"

let str5 ="Maurya"
combine = "Prachi" + "Maurya"
console.log("Prachi"+" " +"Maurya")


// We can use escape characters in string to add single quotes, dual quotes, and backslash.

const a ="Hello \'Everyone\' I'm here to help you!"
const b ="Hello \"Everyone\" I'm here to help you!"
const c ="Hello \\Everyone\\ I'm here to help you!"

console.log(a)
console.log(b)
console.log(c)



// We will use a backslash to break a long string in multiple lines of code


const d= `"\Prachi Maurya\"
Shri Ramswaroop Memorial University
Lucknow-deva Road,Barabanki`

console.log(d)


// We can extract a portion of a string using the substring() method.

const e ="Prachi Maurya"
let num = e.toUpperCase();
let num1 = e.toLowerCase();
console.log(num)
console.log(num1)

let subStr = e.substring(5,10);
console.log(subStr)


// Remove leading and trailing whitespaces using trim() method.

let f = " Prachi Maurya   "

let g = f.trim();

console.log(g)


// Access individual characters in a string using bracket notation and charAt() method.


let prachi="Myself"

let Maurya = prachi.charAt(2)
console.log(Maurya)

// There are some inbuilt methods that can be used to compare strings such as the equality operator and another like localeCompare() method.

let num3 =  52;
let num4 = 56;
let result = num3 ==num4;
console.log(result)

// We can create a JavaScript string using the new keyword

const str0 = new String("Prachi Maurya")
console.log(str0)












