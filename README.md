# Student Grade Calculator

A small web app that collects a student's information, calculates the average of their course scores and gives a final grade. Built with HTML, CSS and plain JavaScript.

## Features

- Enter name, student ID and department
- Add or remove courses
- Score each course out of 100 and see its letter grade instantly
- Calculate the average and final grade
- Input validation

## Project structure

```
student-grade-calculator/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## How to run

Open `index.html` in a browser. No installation or build step is needed.

## Grading scale

| Score    | Grade |
|----------|-------|
| 90 - 100 | A     |
| 80 - 89  | B     |
| 70 - 79  | C     |
| 60 - 69  | D     |
| below 60 | F     |

To change it, edit `GRADE_SCALE` in `js/script.js`. All courses count equally in the average.
