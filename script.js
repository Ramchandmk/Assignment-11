// 1) -> Expression Function 

const discountPrice = function (price, discountPercent) {
    let discount = (price * discountPercent) / 100;
    return price - discount;
};

console.log(discountPrice(1000,30));// 700

//-----------------------------------------------------------------------
    

// 2) -> Arrow Function
// Double in Number

const doubleNumber = (num) => num * 2;

// Example:
console.log(doubleNumber(7)); // 14

//-------------------------------------------------------------------------



// 3) Celsius -> Fahrenheit
// Formula: F = C * 9/5 + 32
const celsiusToFahrenheit = (celsius) => (celsius * 9/5) + 32;

// Example
console.log(celsiusToFahrenheit(0)); // 32
console.log(celsiusToFahrenheit(25)); // 77
console.log(celsiusToFahrenheit(37)); // 98.6

//--------------------------------------------------------------------------


// 4) Check if Number is Positive

const isPositive = (num) => num >= 0;

console.log(isPositive(0)); // true
console.log(isPositive(-1)); // False



    
