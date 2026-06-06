// Exporting a simple constant string
export const message = "Welcome to JavaScript Modules!";

// Exporting a function that takes a name and returns a greeting
export function greet(name) {
    if (!name) return "Hello, Stranger!";
    return `Hello, ${name}! Hope you have a great day.`;
}