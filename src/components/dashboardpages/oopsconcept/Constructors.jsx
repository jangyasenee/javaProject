import React from "react";
import { Wrench, ListChecks, Repeat, Link, ThumbsUp } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";
import constructorImg from "../../../assets/constructors/Picture4.jpg"

const constructorCards = [
  {
    id: 1,
    icon: "Wrench",
    title: "What is a Constructor?",
    description:
      "A constructor is a special method used to initialize objects in Java . It is automatically called when an object is created . Constructors share the same name as the class and do not have a return type.",
    points: [],
  },
  {
    id: 2,
    icon: "ListChecks",
    title: "Rules for Naming Constructors",
    points: [
      "1. A constructor must have the same name as the class in which it resides.",
      "2.	Unlike methods, constructors do not have a return type, not even void.",
      "3.	Cannot Be Abstract, Final, Static, or Synchronized – These modifiers are not allowed in constructor declarations.",
      "4.	You can use access modifiers (like public, private, or protected) to control which other classes can call the constructor.",
    ],
  },
  {
    id: 3,
    icon: "Wrench",
    title: "Types of Constructors",
    points: [
      "a) Default Constructor :-",
      "✔ No parameters",
      "✔ Automatically created if no constructor is defined in the class",
          "✔ Used for basic object initialization",
      "b) Parameterized Constructor :- ",
       "✔ Takes arguments to set values at object creation",
       "✔ Allows flexible initialization of object properties",
      "c) Copy Constructor :- ",
       "✔ Creates a new object by copying values from an existing object",
        "✔ Used for cloning objects",
    ],
    code: `
    // Default Constructor
    class Example {
    Example() { // Default Constructor
        System.out.println("Default Constructor Called");
    }
         public static void main(String[] args) {
        Example obj = new Example(); // Constructor is invoked
    }
}

 // Parameterized Constructor
 class Example {
    int num;
    
    Example(int x) { // Parameterized Constructor
        num = x;
    }

    void display() {
        System.out.println("Value: " + num);
    }
    
    public static void main(String[] args) {
        Example obj = new Example(100); // Passes argument to constructor
        obj.display();
    }
  }

  // Copy Constructor
    class Example {
    int num;
    
    Example(int x) {
        num = x;
    }
    
    Example(Example obj) { // Copy Constructor
        num = obj.num;
    }

    void display() {
        System.out.println("Value: " + num);
    }
    
    public static void main(String[] args) {
        Example obj1 = new Example(50);
        Example obj2 = new Example(obj1); // Copy Constructor called
        obj2.display();
    }
  }`
  
,
  },
  {
    id: 4,
    icon: "Repeat",
    title: "Constructor Overloading",
    description:"",
    points:[
      "✔ Multiple constructors in the same class with different parameters",
      "✔ Allows flexibility in object creation",

    ],
    code: `class Example {
    Example() {
        System.out.println("Default Constructor");
    }
    
    Example(int x) {
        System.out.println("Parameterized Constructor with value: " + x);
    }

    public static void main(String[] args) {
        Example obj1 = new Example();
        Example obj2 = new Example(100);
    }
}`,
  },
  {
    id: 5,
    icon: "Link",
    title: "Usage of this Keyword in Constructors",
    description:"",
    points: [
      "✔ Refers to current class instance",
      "✔ Used to differentiate between instance variables and parameters",
      "✔ Can call another constructor from the same class using this()",
    ],
    code: `class Example {
    int num;

    Example(int num) {
        this.num = num; // 'this' differentiates instance variable
    }

    void display() {
        System.out.println("Value: " + num);
    }

    public static void main(String[] args) {
        Example obj = new Example(10);
        obj.display();
    }
}
`,
  },
  {
    id: 6,
    icon: "Repeat",
    title: "Constructor Chaining",
     points:[ "✔ Calls one constructor from another in the same class",
      "✔ Helps avoid redundant code"],
    code: `class Example {
    Example() {
        this(100); // Calls parameterized constructor
        System.out.println("Default Constructor");
    }

    Example(int x) {
        System.out.println("Parameterized Constructor with value: " + x);
    }

    public static void main(String[] args) {
        Example obj = new Example();
    }
}
Output:
Parameterized Constructor with value: 100  
Default Constructor`,
  },
  {
    id: 7,
    icon: "ThumbsUp",
    title: "Advantages of Constructors",
    points: [
      "✔ Automatic execution when object is created.",
      "✔ Encapsulation ensures safe object initialization",
      "✔ Reduces redundant code using constructor chaining",
    ],
  },
];

const iconMap = {
  Wrench: <Wrench className="text-purple-600 dark:text-purple-300" size={24} />,
  ListChecks: (
    <ListChecks className="text-blue-600 dark:text-blue-300" size={24} />
  ),
  Repeat: <Repeat className="text-orange-600 dark:text-orange-300" size={24} />,
  Link: <Link className="text-red-500 dark:text-red-400" size={24} />,
  ThumbsUp: (
    <ThumbsUp className="text-pink-600 dark:text-pink-300" size={24} />
  ),
};

const Constructors = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Constructors
        </h1>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-8">
        {constructorCards.map((card) => (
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
              <p className="text-gray-700 dark:text-gray-300 mb-5 leading-relaxed">
                {card.description}
              </p>
            )}

            {card.points && (
              <ul className="space-y-3 mb-6">
                {card.points.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-800 dark:text-gray-200"
                  >
                    <TiInputChecked
                      className="text-green-500 mt-1"
                      size={20}
                    />
                    <span className="whitespace-pre-line font-mono">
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

      {/* Bottom Image */}
      <div className="mt-16 ">
        <img
          src={constructorImg}
          alt="Constructor image"
          className="w-full orounded-lg shadow-lg"
        />
      </div>
    </div>
  );
};

export default Constructors;