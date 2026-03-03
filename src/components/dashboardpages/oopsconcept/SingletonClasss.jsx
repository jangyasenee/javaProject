import React from "react";
import { Lock, Settings, Code, ShieldCheck } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";

const singletonCards = [
  {
    id: 1,
    icon: "ShieldCheck",
    title: "What is a Singleton Class?",
    description:
      "A Singleton class is a class that allows only one object to be created, and that object is created and managed inside the class itself.",
    points: [],
  },
  {
    id: 2,
    icon: "Settings",
    title: "How to Create Our Own Singleton Class?",
    description:
      "We can create our own Singleton class by using a factory method and by declaring the constructor as private. The factory method ensures that only one object is created, and the private constructor restricts object creation from outside the class.",
    points: [],
  },
  {
    id: 3,
    icon: "Code",
    title: "Example of Singleton Class",
    code: `public class MySingleton {

  // Step 1: Static variable
  private static MySingleton instance;

  // Step 2: Private constructor
  private MySingleton() {
    System.out.println("Singleton instance created.");
  }

  // Step 3: Public static factory method
  public static MySingleton getInstance() {
    if (instance == null) {
      instance = new MySingleton();
    }
    return instance;
  }

  public void showMessage() {
    System.out.println("Hello from Singleton!");
  }
}`,
  },
];

// Icon Map
const iconMap = {
  ShieldCheck: (
    <ShieldCheck className="text-purple-600 dark:text-purple-300" size={24} />
  ),
  Settings: <Settings className="text-blue-600 dark:text-blue-300" size={24} />,
  Code: <Code className="text-green-600 dark:text-green-300" size={24} />,
  Lock: <Lock className="text-red-500 dark:text-red-400" size={24} />,
};

const SingletonClasss = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Singleton Class
        </h1>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-8">
        {singletonCards.map((card) => (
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

            {card.points && (
              <ul className="space-y-3">
                {card.points.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-800 dark:text-gray-200"
                  >
                    <TiInputChecked className="text-green-500 mt-1" size={20} />
                    <span className="whitespace-pre-line font-mono">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            )}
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

export default SingletonClasss;
