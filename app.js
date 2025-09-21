
// 1
let multidimensionalArray = [[], [], []];

// 2
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// 3
for (let i = 1; i <= 10; i++) {
    document.write(i + "<br>");
}

// 4
let tableNumber = prompt("Enter table number:");
let tableLength = prompt("Enter table length:");
for (let i = 1; i <= tableLength; i++) {
    document.write(tableNumber + " * " + i + " = " + tableNumber * i + "<br>");
}

// 5
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (let i = 0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>");
}

// 6
document.write("Counting: ");
for (let i = 1; i <= 15; i++) {
    document.write(i + ", ");
}
document.write("<br>");

document.write("Reverse counting: ");
for (let i = 10; i >= 1; i--) {
    document.write(i + ", ");
}
document.write("<br>");

document.write("Even: ");
for (let i = 0; i <= 20; i += 2) {
    document.write(i + ", ");
}
document.write("<br>");

document.write("Odd: ");
for (let i = 1; i <= 19; i += 2) {
    document.write(i + ", ");
}
document.write("<br>");

document.write("Series: ");
for (let i = 1; i <= 10; i++) {
    document.write(2 * i + "k, ");
}
document.write("<br>");

// 7
let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let search = prompt("Enter item to search:");
let found = false;
for (let i = 0; i < A.length; i++) {
    if (A[i] === search) {
        found = true;
        break;
    }
}
if (found) {
    alert(search + " is found in the list.");
} else {
    alert(search + " is not found in the list.");
}

// 8
let numbers = [24, 53, 78, 91, 12];
let largest = numbers[0];
for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        largest = numbers[i];
    }
}
document.write("Largest number: " + largest + "<br>");

// 9
let smallest = numbers[0];
for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < smallest) {
        smallest = numbers[i];
    }
}
document.write("Smallest number: " + smallest + "<br>");

// 10
document.write ("Multiples of 5: ");
for (let i = 1; i <= 100; i++) {
    if (i % 5 === 0) {
        document.write(i + ", ");
    }
}