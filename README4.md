# Web Dev I - Lab Assignment 4: Prompt Quizzer (JavaScript Console Game)

A browser-console-based interactive quiz game built with core JavaScript (`arrays`, `objects`, `for` loops, `conditionals`, `functions`, `prompt()`, and `alert()`).

## Features Implemented
- Stores 7 structured question-and-answer objects inside the `quizQuestions` array.
- Encapsulates all game flow inside `runQuiz()` with a `score` tracker.
- Iterates sequentially through questions using a `for` loop.
- Normalizes user input via `.toLowerCase().trim()` for case-insensitive, whitespace-tolerant evaluation (and safely handles `Cancel` / `null` inputs).
- Provides immediate `alert()` feedback after every question and displays the final score at the end.

## How to Run in the Browser Console
1. Open any browser tab (e.g., Google Chrome or Microsoft Edge).
2. Open Developer Tools by pressing `F12` (or `Ctrl + Shift + J` on Windows / `Cmd + Option + J` on Mac) and switch to the **Console** tab.
3. Copy the entire contents of `quiz.js`, paste it into the console, and press **Enter**.
4. Answer each dialog prompt and view your score at the end.