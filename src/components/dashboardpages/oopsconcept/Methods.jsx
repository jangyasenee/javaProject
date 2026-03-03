import React from "react";
import {
  Code,
  Layers,
  Repeat,
  ArrowRightCircle,
  GitCompare,
} from "lucide-react";
import { TiInputChecked } from "react-icons/ti";
import methodImg from "../../../assets/methods/Picture1.png"

const methodCards = [
  {
    id: 1,
    icon: "Code",
    title: "What is a Method?",
    description:
      "A method is a block of code that performs a specific task. It is used to define behaviour in a class and can be called multiple times to reuse the functionality, making programs more efficient and organized.",
    points: [],
  },
  {
    id: 2,
    icon: "Layers",
    title: "Syntax of a Method",
    points: [
      "A method in Java consists of a declaration and implementation:",
      "Declaration (Method Signature):- Includes access modifier, return type, method name, parameters.",

      "Implementation (Method Body):- Contains the logic inside {} brackets.",
    ],
    code: `// Method Declaration
public int add(int a, int b);

// Method Implementation
public int add(int a, int b) {
   return a + b;
}`,
  },
  {
    id: 3,
    icon: "GitCompare",
    title: "Types of Methods",
    points: [
      "Non-Static (Instance) Method: These methods belong to objects, meaning you need to create an object to call them.They can access instance variables and other non-static methods and static methods.",
      "Static Method: These belong to the class itself. They can be called directly, with object name, or using the class name.",
    ],
    code: `// Non-Static Method
class Example {
   void show() {
      System.out.println("Non-static method");
   }

   public static void main(String[] array) {
      Example obj = new Example();
      obj.show(); // Called using object
   }
}

// Static Method
class Example {
   static void display() {
      System.out.println("Static method");
   }
}
Example.display(); // Called directly using class name(recommended)
display();         // Called directly 
obj.display();     // Through object`,
  },
  {
    id: 4,
    icon: "Repeat",
    title: "Arguments in Methods",
    description:
      "Method argument is known as the input to the method.There are 2 types of method based on the argument.",
    points: [
      "With No Argument Method: No parameters in the method declaration",
      "Parameterized Method: It accepts arguments to process data.",
      "Primitive as Argument: Passes basic data types (byte, short, int, char, float, double, long, boolean ).",
      "Non-Primitive as Argument: Passes objects as arguments.",
      "Both Primitive & Non-Primitive: Takes a mix of both.",
    ],
    code: `// No Argument Method
void greet() {
   System.out.println("Hello!");
}

// Parameterized Method
void greet(String name) {
   System.out.println("Hello " + name);
}

// Primitive Argument
int square(int num) {
   return num * num;
}

// Non-Primitive Argument
void display(Student s) {
   System.out.println(s.name);
}

// Both Primitive & Non-Primitive
void showData(int id, String name) {
   System.out.println("ID: " + id + ", Name: " + name);
}`,
  },
  {
    id: 5,
    icon: "ArrowRightCircle",
    title: "Return Types in Methods",
    description:
      "Return type represents the output of a method.There are 3 types of return type.",
    points: [
      "Void (No Return Value): Performs operations but does not return anything.",
      "Primitive Return Type: Returns basic values like int, double, boolean.",
      "Non-Primitive Return Type: Returns objects, arrays, or collections.",
      "How to print the return value of return statement:-",
      "1. by calling that method inside the printing statement.",
      "2. by storing it in a variable and then printing that variable.",
    ],
    code: `// Void Return Type
void printMessage() {
   System.out.println("Hello!");
}

// Primitive Return Type
int getNumber() {
   return 10;
}

// Non-Primitive Return Type
String getName() {
   return "John";
}
   
// Return value of Return Statement
   class Demo 
{	
	public String m1()
	{
		System.out.println("Hellooo");
		return "Subhadeep";
	}
	public static void main(String[] args) 
	{
		Demo d=new Demo();
		System.out.println(d.m1()); //------1

		String s=d.m1();
		System.out.println(s); //-----------2
	}
}`,
  },
  {
    id: 6,
    icon: "Code",
    title: "Important Notes",
    points: [
      "We can call a method inside a method but we cannot declare a method inside a method.",
      "We can declare more then 1 method(user defined) inside a class.",
      "We cannot create a object of a method.",
      "We have to call a method in order to execute it ,it will not get executed or call automatically ,only main method is a method which will get execute automatically rest every method we are declaring.",
    ],
  },
];

// Icon Map
const iconMap = {
  Code: <Code className="text-purple-600 dark:text-purple-300" size={24} />,
  Layers: <Layers className="text-blue-600 dark:text-blue-300" size={24} />,
  Repeat: <Repeat className="text-green-600 dark:text-green-300" size={24} />,
  ArrowRightCircle: (
    <ArrowRightCircle
      className="text-orange-600 dark:text-orange-300"
      size={24}
    />
  ),
  GitCompare: (
    <GitCompare className="text-pink-600 dark:text-pink-300" size={24} />
  ),
};

const Methods = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Methods
        </h1>
      </div>

      <div className="flex flex-col gap-8">
        {methodCards.map((card) => (
          <div
            key={card.id}
            className="w-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-8 border-purple-600 hover:shadow-xl transition duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              {iconMap[card.icon]}
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {card.title}
              </h2>
            </div>

            {card.description && (
              <p className="text-gray-700 dark:text-gray-300 mb-5 text-base leading-relaxed">
                {card.description}
              </p>
            )}

            <ul className="space-y-3">
              {card.points.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-gray-800 dark:text-gray-200"
                >
                  <TiInputChecked className="text-green-500 mt-1" size={20} />
                  <span className="whitespace-pre-line">{point}</span>
                </li>
              ))}
            </ul>

            {card.code && (
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono mt-6 whitespace-pre-wrap">
                {card.code}
              </pre>
            )}
            {card.id === 2 && (
              <div className="mt-6">
                <img
                  src={methodImg}
                  alt="Method Image"
                  className="w-full rounded-lg shadow-md"
                />
              </div>
            )}
            {card.id === 3 && (
  <div className="mt-6 overflow-x-auto">
    <table className="w-full border border-gray-300 dark:border-gray-600 text-left">
      <thead className="bg-purple-100 dark:bg-gray-700">
        <tr>
          <th className="p-3 border">Feature</th>
          <th className="p-3 border">Non-Static Method</th>
          <th className="p-3 border">Static Method</th>
        </tr>
      </thead>
      <tbody className="bg-white dark:bg-gray-800">
        <tr>
          <td className="p-3 border">Instance Required</td>
          <td className="p-3 border">Yes</td>
          <td className="p-3 border">No</td>
        </tr>
        <tr>
          <td className="p-3 border">Access Instance Variables</td>
          <td className="p-3 border">Yes</td>
          <td className="p-3 border">No</td>
        </tr>
        <tr>
          <td className="p-3 border">Access Static Variables</td>
          <td className="p-3 border">Yes</td>
          <td className="p-3 border">Yes</td>
        </tr>
        <tr>
          <td className="p-3 border">Overriding Allowed</td>
          <td className="p-3 border">Yes</td>
          <td className="p-3 border">No</td>
        </tr>
      </tbody>
    </table>
  </div>
)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Methods;
