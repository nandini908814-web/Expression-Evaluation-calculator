# 🧮 Expression Evaluation Calculator
### Infix to Postfix Conversion & Postfix Expression Evaluation

A web-based Expression Evaluation Calculator developed using **HTML, CSS, and JavaScript**. This project demonstrates the application of the **Stack Data Structure** in converting mathematical expressions from Infix notation to Postfix notation and evaluating the resulting Postfix expression.

---

## 📌 Project Overview

In mathematics and computer science, expressions can be represented in different notations, such as Infix and Postfix.

This project provides an interactive calculator that:
- Converts Infix expressions into Postfix expressions.
- Evaluates Postfix expressions using a Stack.
- Displays the final calculated result.
- Demonstrates the step-by-step conversion and evaluation processes.

The main objective is to understand how stacks are used in expression processing and evaluation.

## 🎯 Objectives

- Understand the working principle of Stack Data Structures.
- Implement Infix to Postfix conversion.
- Understand operator precedence and associativity.
- Evaluate Postfix expressions using stack operations.
- Develop an interactive and user-friendly web application.

## ✨ Features

- **Infix to Postfix Conversion:** Automatically converts mathematical expressions into postfix notation.
- **Postfix Evaluation:** Calculates the result using stack-based operations.
- **Step-by-Step Demonstration:** Displays conversion and evaluation steps.
- **Operator Precedence:** Handles operator precedence and associativity.
- **Parentheses Support:** Processes expressions containing brackets.
- **Error Handling:** Detects invalid expressions and division by zero.
- **Interactive Interface:** Provides a clean and responsive user interface.
- **Example Expressions:** Includes sample expressions for quick testing.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the website |
| CSS3 | Styling and responsive design |
| JavaScript | Conversion and evaluation logic |

## 🧠 Data Structure Used

### Stack

A Stack is a linear data structure that follows the **LIFO (Last In, First Out)** principle.

The project uses stacks for two main operations:

1. **Infix to Postfix Conversion:** Operators are temporarily stored in a stack according to their precedence and associativity.
2. **Postfix Evaluation:** Operands are pushed onto the stack, and operators perform calculations using the stored operands.

## ⚙️ Supported Operators

| Operator | Operation |
|---|---|
| `+` | Addition |
| `-` | Subtraction |
| `*` | Multiplication |
| `/` | Division |
| `%` | Modulus |
| `^` | Exponentiation |
| `( )` | Parentheses |

The calculator supports integer and decimal numbers.

## 🔄 Working Principle

### 1. Infix Expression

An expression in which operators are written between operands.

Example:

`(12 + 3) * 4 - 8 / 2`

### 2. Postfix Conversion

The expression is converted into postfix notation by using a stack.

**Postfix Expression:**

`12 3 + 4 * 8 2 / -`

### 3. Postfix Evaluation

The postfix expression is evaluated using stack operations.

### 4. Final Result

**Answer: 56**

## 📂 Project Structure

```text
Expression-Evaluation-Calculator/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

- `index.html` – Defines the structure and layout of the calculator.
- `style.css` – Provides styling and responsive design.
- `script.js` – Implements Infix to Postfix conversion and Postfix evaluation.
- `README.md` – Contains project documentation.

## 🚀 How to Run the Project

1. Download or clone this repository.
2. Extract the project folder if downloaded as a ZIP file.
3. Open the folder in Visual Studio Code.
4. Make sure all project files are in the same directory.
5. Open `index.html`.
6. Right-click and select **Open with Live Server**.

The calculator will open in your default web browser.

## 🧪 Sample Test Case

**Input:**
```text
(12 + 3) * 4 - 8 / 2
```

**Postfix Output:**
```text
12 3 + 4 * 8 2 / -
```

**Final Result:**
```text
56
```

## 📚 Learning Outcomes

Through this project, we learned:

- Practical implementation of Stack Data Structures.
- Infix and Postfix expression representations.
- Operator precedence and associativity.
- Stack-based expression evaluation.
- JavaScript programming and event handling.
- Frontend development using HTML and CSS.
- Project deployment using GitHub.

## 🔮 Future Enhancements

- Support for additional mathematical functions.
- Expression history and previous calculations.
- Improved visualization of stack operations.
- More advanced mathematical expression handling.
- Dark mode and additional interface customization.

## 👨‍💻 Project Information

**Project Title:** Expression Evaluation Calculator

**Topic:** Infix to Postfix Conversion and Postfix Expression Evaluation

**Domain:** Data Structures and Web Development

**Technologies:** HTML, CSS, JavaScript

**Application Type:** Interactive Web Application

---

⭐ If you find this project useful, consider giving this repository a star!

**Developed as an academic mini project to demonstrate the practical application of Stack Data Structures in expression conversion and evaluation.**
