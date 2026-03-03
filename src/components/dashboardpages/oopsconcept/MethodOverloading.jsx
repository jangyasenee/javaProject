import React from "react";
import { Repeat, ListChecks, Settings, ThumbsUp, Code } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";

const overloadingCards = [
  {
    id: 1,
    icon: "Repeat",
    title: "Definition of Method Overloading",
    description:
      "This is a feature in Java that allows multiple methods with the same name but different parameters.•	It helps in improving code readability and maintainability.Increases flexibility by allowing different types or numbers of arguments.",
    points: [],
  },
  {
    id: 2,
    icon: "ListChecks",
    title: "Rules for Method Overloading",
    points: [
      "Methods must have the same name.",
      "Methods must have different parameter lists (number, type, or order of parameters).",
      "Return type can be different.",
      "Cannot overload methods solely based on return type.",
    ],
  },
  {
    id: 3,
    icon: "Settings",
    title: "Ways to Achieve Method Overloading",
    points: [
      "1. By Changing Number of Parameters:",
      "Example: calculate(int a), calculate(int a, int b).",
      "2. By Changing Type of Parameters:",
      "Example: print(int num), print(String text).",
      "3. By Changing Order of Parameters:",
      "Example: display(int a, double b), display(double b, int a).",
    ],
  },
  {
    id: 4,
    icon: "ThumbsUp",
    title: "Advantages of Method Overloading",
    points: [
      "Reduces redundant code by using a single method name.",
      "Makes code more intuitive and readable.",
      "Allows different ways of calling the same function with different inputs.",
    ],
  },
  {
    id: 5,
    icon: "Code",
    title: "Example of Method Overloading",
    points: [],
    code: `class OverloadExample {
  void show(int a) {
    System.out.println("Integer: " + a);
  }

  void show(double a) {
    System.out.println("Double: " + a);
  }

  void show(String text) {
    System.out.println("String: " + text);
  }

  public static void main(String[] args) {
    OverloadExample obj = new OverloadExample();
    obj.show(10);
    obj.show(15.5);
    obj.show("Hello");
  }
}`,
  },
];

// Icon Map
const iconMap = {
  Repeat: <Repeat className="text-purple-600 dark:text-purple-300" size={24} />,
  ListChecks: (
    <ListChecks className="text-blue-600 dark:text-blue-300" size={24} />
  ),
  Settings: (
    <Settings className="text-green-600 dark:text-green-300" size={24} />
  ),
  ThumbsUp: (
    <ThumbsUp className="text-orange-600 dark:text-orange-300" size={24} />
  ),
  Code: <Code className="text-red-500 dark:text-red-400" size={24} />,
};

const MethodOverloading = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Method Overloading
        </h1>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-8">
        {overloadingCards.map((card) => (
          <div
            key={card.id}
            className="w-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-8 border-purple-600 hover:shadow-xl transition duration-300"
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              {iconMap[card.icon]}
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {card.title}
              </h2>
            </div>

            {/* Description */}
            {card.description && (
              <p className="text-gray-700 dark:text-gray-300 mb-5 text-base leading-relaxed">
                {card.description}
              </p>
            )}

            {/* Points */}
            <ul className="space-y-3">
              {card.points.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-gray-800 dark:text-gray-200"
                >
                  <TiInputChecked className="text-green-500 mt-1" size={20} />
                  <span className="whitespace-pre-line font-mono">{point}</span>
                </li>
              ))}
            </ul>
            {card.code && (
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono mt-6 whitespace-pre-wrap">
                {card.code}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MethodOverloading;
