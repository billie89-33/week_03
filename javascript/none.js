let numbers = [1,2,3,4]

function sumNumbers(){
  let sum = 0;
    for(let i = 0; i < numbers.length; i++){
        //console.log(`รอบที่ 1 ${sum}+${numbers[i]} ยอดรวมรอบแรก ${sum +=numbers[i]} `)
               sum +=numbers[i]
    }
    return sum;
}


/*
function greet(name, role2) {
  // write function logic here
  const role = "Coder";
  // set return value of this function
  return `Hello, my name is ${name}. I work as a ${role} but at night I am a ${role2}.`;
}

// template literal a.k.a 'backtick'

// 'function' keyword
// function name
// bracket () syntax
// bracket {} syntax
// 'return' keyword

//greet(); // calling this function returns "Hello world!"

//console.log(greet("Neeti", "Hacker"));

// function(){}
*/


