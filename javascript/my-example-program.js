const readline = require('readline/promises'); // ต้องมีบรรทัดนี้
const rl = readline.createInterface({ input: process.stdin, output: process.stdout }); // และบรรทัดนี้

// ... ฟังก์ชันแปลงอุณหภูมิของคุณ ...
function celsiusToFahrenheit(celsius) { return (celsius * 9) / 5 + 32; }
function fahrenheitToCelsius(fahrenheit) { return ((fahrenheit - 32) * 5) / 9; }

async function main() {
    
    const tempInput = await rl.question("Enter your temperature: ");
    const unitInput = await rl.question("Enter unit (C or F): ");
    
    const temp = parseFloat(tempInput);
    const unit = unitInput.trim().toUpperCase();

    if (unit === "C") {
        console.log(`${temp}C is ${celsiusToFahrenheit(temp).toFixed(2)}F`);
    } else if (unit === "F") {
        console.log(`${temp}F is ${fahrenheitToCelsius(temp).toFixed(2)}C`);
    } else {
        console.log("Invalid unit!");
    }

    rl.close();
}

main();