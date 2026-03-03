import React from "react";
import { Wrench, ListChecks, Copy, Repeat, Link } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";

const variableCards = [
  {
    id: 1,
    icon: "Wrench",
    title: "What is a Variable?",
    description:
      "Variable is a name or reference to a memory allocation where we are going to store our data.Data can be values as well as objects.",
    points: [
      "There are 2 parts of variable.",
      "1. Declaration",
      "2. Initialisation",
      "Declaration is mandatory whereas initialization is optional.",
      "If we are not initializing, JVM will provide default value according to the data type.",
    ],
  },

  {
    id: 2,
    icon: "ListChecks",
    title: "Types of Variables",
    description:
      "categorization of the variable has been done on the basis of where we are declaring the variable and how we are declaring the variable.",
    points: [
      "1. Non-Static variable",
      "2. Static variable",
      "3. Local Variable",
    ],
  },

  {
    id: 3,
    icon: "Repeat",
    title: "Non-Static Variable",
    description:
      "These are the variables whose values differs from object to object. Every object will have a separate copy of non-static variable.",
    points: [
      "The non-static variables are declared inside the class but outside the method block or constructor.",
      "There is only one way in which we can access a non-static variable and that is by the help of object reference.",
      "The non-static variables are stored in Heap area.",
      "The memory of the non-static variable will be allocated after the creation of the object and that to be inside of the object.",
      "Two non-static variable names cannot be same.",
    ],
    code: `// Declaration Example
class A {
   int x = 10;// Non-static variable

   public static void main(String[] args) {

   }
}

// Access Example
class Ball {
   int x = 10;
   char z = 'a';

   public static void main(String[] args) {
      Ball b = new Ball();
      System.out.println(b.x);
      System.out.println(b.z);
   }
}

// Proof non-static variable can vary there value from object to object.
class Ball {
   int x = 10;

   public static void main(String[] args) {
      Ball b = new Ball();
      Ball b1 = new Ball();
      System.out.println(b.x);
      System.out.println(b1.x);
      b.x = 90;
      System.out.println(b.x);
      System.out.println(b1.x);
      b1.x=0;
		System.out.println(b.x);
		System.out.println(b1.x);

   }
}`,
  },

  {
    id: 4,
    icon: "Link",
    title: "Static Variable",
    description:
      "These variables have the same value for all objects of the class. Only one copy of a static variable is created and shared among all objects. Static variables are also called Class Variables.",
    points: [
      "Static variables are declared inside the class but with the static keyword, and outside of method blocks or constructors.",
      "There are two ways to access a static variable:",
      "1.	Using class name (Recommended)",
      "2.	Using object reference",
      "Static variables are stored in the Method Area (also called Class Area).",
      "Memory for static variables is allocated only once when the class is loaded by the JVM.",
    ],
    code: `// Declaration
class Student {
   static String college = "TAT";// static variable
}

// Use of a Static Variable
class Student {
    static String college = "TAT";

    public static void main(String[] args) {
        System.out.println(Student.college);  // using class name
        Student s = new Student();
        System.out.println(s.college);        // using object
    }
}

// Usage Example
class Student {
    static String college = "TAT";
    public static void main(String[] args) {
        Student s1 = new Student();
        Student s2 = new Student();
        System.out.println(s1.college);  // TAT
        System.out.println(s2.college);  // TAT
        s1.college = "MIT";
        System.out.println(s1.college);  // MIT
        System.out.println(s2.college);  // MIT (shared value)
    }
}`,
  },

  {
    id: 5,
    icon: "Copy",
    title: "Local Variable",
    description:
      "A local variable is declared inside a method, constructor, or block. It is created when the method is called and destroyed when the method finishes. Local variables are not accessible outside the method.",
    points: [
      "Local variables must be initialized before use.",
      "They are stored in the Stack area.",
      "No default values are given by JVM to local variables.",
    ],
    code: ` 
    //Declaration
    class Demo {
    public static void main(String[] args) {
        int x = 5;  // ---> Local variable
        System.out.println(x);
    }
}

// Example Usage
public class Example {
    public static void main(String[] args) {
        int x;
        // System.out.println(x); // ❌ Error: variable x might not have been initialized
    }
}`,
  },
];

const iconMap = {
  Wrench: <Wrench className="text-purple-600" size={24} />,
  ListChecks: <ListChecks className="text-blue-600" size={24} />,
  Copy: <Copy className="text-green-600" size={24} />,
  Repeat: <Repeat className="text-orange-600" size={24} />,
  Link: <Link className="text-red-500" size={24} />,
};

const Variables = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Variables
        </h1>
      </div>

      <div className="flex flex-col gap-8">
        {variableCards.map((card) => (
          <div
            key={card.id}
            className="w-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-8 border-purple-600"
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

            {card.points && card.points.length > 0 && (
              <ul className="space-y-3 mb-6">
                {card.points.map((point, index) => (
                  <li key={index} className="flex gap-3">
                    <TiInputChecked className="text-green-500 mt-1" size={20} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            {card.code && (
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono">
                {card.code}
              </pre>
            )}
          </div>
        ))}
        <div className="w-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-8 border-purple-600">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              📊 Summary Table
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border border-gray-300 dark:border-gray-600 text-left text-sm">
              <thead className="bg-purple-600 text-white">
                <tr>
                  <th className="px-4 py-2 border">Type</th>
                  <th className="px-4 py-2 border">Declared In</th>
                  <th className="px-4 py-2 border">Access Method</th>
                  <th className="px-4 py-2 border">Memory Area</th>
                  <th className="px-4 py-2 border">Default Value</th>
                </tr>
              </thead>

              <tbody className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200">
                <tr>
                  <td className="px-4 py-2 border">Non-static</td>
                  <td className="px-4 py-2 border">
                    Inside class, outside method
                  </td>
                  <td className="px-4 py-2 border">Object reference</td>
                  <td className="px-4 py-2 border">Heap</td>
                  <td className="px-4 py-2 border">Yes</td>
                </tr>

                <tr>
                  <td className="px-4 py-2 border">Static</td>
                  <td className="px-4 py-2 border">
                    Inside class, outside method (with static)
                  </td>
                  <td className="px-4 py-2 border">Class name / Object</td>
                  <td className="px-4 py-2 border">Method Area</td>
                  <td className="px-4 py-2 border">Yes</td>
                </tr>

                <tr>
                  <td className="px-4 py-2 border">Local</td>
                  <td className="px-4 py-2 border">Inside method/block</td>
                  <td className="px-4 py-2 border">Only inside that method</td>
                  <td className="px-4 py-2 border">Stack</td>
                  <td className="px-4 py-2 border text-red-500 font-semibold">
                    ❌ No
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Variables;
