import React from "react";
import { RefreshCcw, ListChecks, GitBranch, Layers, Code } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";

const overridingCards = [
  {
    id: 1,
    icon: "RefreshCcw",
    title: "Definition of Method Overriding",
    description:
      "Occurs when a subclass redefines a method from its parent class. Ensures dynamic method dispatch during runtime. Provides polymorphism, allowing flexibility in program behaviour.",
    points: [],
  },
  {
    id: 2,
    icon: "ListChecks",
    title: "Rules for Method Overriding",
    points: [
      "The overriding method must have the same name and same parameter list as the parent method.",
      "The method in the parent class must be inherited by the subclass.",
      "The overriding method cannot have a more restrictive access modifier than the original.",
      "The overriding method cannot override static, final, or private methods.",
    ],
  },
  {
    id: 3,
    icon: "Layers",
    title: "Co-Variant Concept",
    description:
      "If we want to change the return type in method overriding then we will go for co-variant concept . In order to perform co-variant concept we have to follow some rules:-",
    points: [
      "Rule 1: We can only use non-primitive data type.",
      "Rule 2: Parent class return type must be the parent of child return type.",
    ],
    code: `class Parent {
  public String lunch() {
    System.out.println("roti");
    return null;
  }
}

class Child extends Parent {
  public Object lunch() {
    System.out.println("biryani");
    return null;
  }
}`,
  },
  {
    id: 4,
    icon: "GitBranch",
    title: "Usage of super Keyword in overriding",
    description: "Used to call the parent class's method.",
    points: [
      "Helps retain original behaviour while extending functionality.",
      "Ensures access to superclass implementations when needed.",
    ],
  },
  {
    id: 5,
    icon: "RefreshCcw",
    title: "Dynamic Method Dispatch (Runtime Polymorphism)",
    points: [
      "Overriding enables method calls to be determined at runtime.",
      "Helps in achieving loose coupling and extensibility.",
    ],
  },
  {
    id: 6,
    icon: "Code",
    title: "Example of Method Overriding",
    points: [],
    code: `class Parent {
  void show() {
    System.out.println("Parent class method.");
  }
}

class Child extends Parent {
  @Override
  void show() {
    System.out.println("Overridden method in Child class.");
  }
}

public class Test {
  public static void main(String[] args) {
    Parent obj = new Child(); // Dynamic Method Dispatch
    obj.show(); // Calls Child's overridden method
  }
}`,
  },
  {
    id: 7,
    icon: "ListChecks",
    title: "Annotations in Method Overriding",
    points: [
      "@Override annotation is used.",
      "Indicates that a method is overriding a superclass method",
      "Helps detect errors if the method does not correctly override",
    ],
  },
];

// Icon Map
const iconMap = {
  RefreshCcw: <RefreshCcw className="text-purple-600 dark:text-purple-300" size={24} />,
  ListChecks: <ListChecks className="text-blue-600 dark:text-blue-300" size={24} />,
  GitBranch: <GitBranch className="text-green-600 dark:text-green-300" size={24} />,
  Layers: <Layers className="text-orange-600 dark:text-orange-300" size={24} />,
  Code: <Code className="text-red-500 dark:text-red-400" size={24} />,
};

const MethodOverriding = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">

      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Method Overriding
        </h1>
      </div>

      <div className="flex flex-col gap-8">
        {overridingCards.map((card) => (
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

export default MethodOverriding;