import React from "react";
import { GitBranch, Repeat, ArrowRightCircle } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";

const flowControlCards = [
  {
    id: 1,
    icon: "GitBranch",
    title: "🌊 Java Flow Control",
    description:
      "Flow control refers to the order in which individual instructions, statements, or function calls are executed or evaluated in a Java program. By default, Java programs execute from top to bottom, but we can change this flow using Flow Control Statements.",
    points: [
      "✅ Categories of Flow Control Statements",
      "1. Selection Statements (Decision-Making)",
      "2. Iteration Statements (Loops)",
      "3. Transfer Statements (Jump/Branching)",
    ],
  },

  {
    id: 2,
    icon: "GitBranch",
    title: "1. Selection Statements (Decision Making)",
    description:
      "Used to choose between different paths of execution based on conditions.",
    points: [
      `a. if-else Statement :-
      _________________________ 

      Syntax:
if (condition) {
    // Executes if condition is true
} else {
    // Executes if condition is false
}
      Rules:
      • Condition must be a boolean expression.
      • Only one block is executed.

      Special Case:,
      • If else is missing, and the condition is false, nothing will be executed.

      b. else-if Ladder :- 
      _____________________________
      Used when we need to check multiple conditions.

      Special Case:,
      • Once a condition evaluates to true, the rest are skipped.,
      • All conditions are checked in top-down order.,

      c. switch Statement :- 
      ____________________________
      Used to replace long else-if ladders for checking multiple fixed values.
      Supported data types (Java 7+):
      • byte, short, char, int, enum, String

      Special/Exceptional Cases:
      • break is optional; if omitted, execution falls through.
      • default is optional but recommended.
      • switch does not support ranges like case 1-3:.`,
    ],
    code: `// if-else Syntax
if (condition) {
    // Executes if condition is true
} else {
    // Executes if condition is false
}

// if-else Example
int age = 18;
if (age >= 18) {
    System.out.println("Eligible to vote");
} else {
    System.out.println("Not eligible to vote");
}

// else-if Ladder Syntax
if (condition1) {
    // block1
} else if (condition2) {
    // block2
} else {
    // blockN
}

// else-if Example
int marks = 85;

if (marks >= 90) {
    System.out.println("Grade A");
} else if (marks >= 75) {
    System.out.println("Grade B");
} else if (marks >= 60) {
    System.out.println("Grade C");
} else {
    System.out.println("Fail");
}


// switch Syntax
switch(expression) {
    case value1:
        // code
        break;
    case value2:
        // code
        break;
    ...
    default:
        // default code
        break;
}

// switch Example
int day = 2;
switch(day) {
    case 1: System.out.println("Monday"); break;
    case 2: System.out.println("Tuesday"); break;
    default: System.out.println("Invalid Day"); break;
}`,
  },

  {
    id: 3,
    icon: "Repeat",
    title: "2. Iteration Statements (Loops)",
    description: "Used to execute a block of code repeatedly.",
    points: [
      `a. for Loop"
      ________________________________________
      Special Cases:
      • All three parts (init, condition, update) are optional.
      • Multiple variables can be initialized.
      
      b. while Loop
      ________________________________________
      Special Case:
      • If the condition is false initially, loop body won't execute at all.
     
      c. do-while Loop
       ________________________________________
      Special Case:
      • Guarantees at least one execution of loop body.`,
    ],
    code: `// for Loop Syntax
for (initialization; condition; update) {
    // loop body
}

// for Example
for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}

// Infinite loop
for (;;) {
    // Infinite loop
}

// Multiple variable initialization
for (int i = 0, j = 10; i < j; i++, j--) {
    System.out.println(i + " " + j);
}

// while Syntax
while (condition) {
    // loop body
}

// while Example
int i = 1;
while (i <= 5) {
    System.out.println(i);
    i++;
}

// do-while Syntax
do {
    // loop body
} while (condition);

// do-while Example
int x = 1;
do {
    System.out.println(x);
    x++;
} while (x <= 5);`,
  },

  {
    id: 4,
    icon: "ArrowRightCircle",
    title: "3. Transfer Statements (Jump/Branching)",
    description: "Used to change the normal flow of control in loops/switch.",
    points: [
      `a. break
      ________________________________________
      Used to exit from switch or loop (for, while, do-while).

       Special Case : 
      • Breaks only from the nearest loop or switch.

      b. continue
      ________________________________________
      Skips current iteration and jumps to next cycle.

       Special Case :
      • Does not terminate the loop.

      c. return (Bonus)
      ________________________________________
       Used to exit from a method and return control to the caller.`,
    ],
    code: `// break Example
for (int i = 1; i <= 10; i++) {
    if (i == 5) break;
    System.out.println(i);
}

// continue Example
for (int i = 1; i <= 5; i++) {
    if (i == 3) continue;
    System.out.println(i);
}

// return Example
public static int add(int a, int b) {
    return a + b;
}`,
  },
];

const iconMap = {
  GitBranch: <GitBranch className="text-purple-600" size={24} />,
  Repeat: <Repeat className="text-blue-600" size={24} />,
  ArrowRightCircle: <ArrowRightCircle className="text-green-600" size={24} />,
};

const FlowControl = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Flow Control
        </h1>
      </div>

      <div className="flex flex-col gap-8">
        {flowControlCards.map((card) => (
          <div
            key={card.id}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-8 border-purple-600"
          >
            <div className="flex items-center gap-3 mb-4">
              {iconMap[card.icon]}
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {card.title}
              </h2>
            </div>

            {card.description && (
              <p className="text-gray-700 dark:text-gray-300 mb-5">
                {card.description}
              </p>
            )}

            {card.points && (
              <ul className="space-y-2 mb-6">
                {card.points.map((point, index) => (
                  <li key={index} className="flex gap-3">
                    <TiInputChecked className="text-green-500 mt-1" size={20} />
                    <span className="text-gray-800 dark:text-gray-200 whitespace-pre-line">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {card.code && (
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono whitespace-pre-wrap">
                {card.code}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlowControl;
