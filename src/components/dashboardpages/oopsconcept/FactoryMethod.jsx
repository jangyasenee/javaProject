import React from "react";
import { Factory, Code, Settings, Lightbulb } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";

const factoryCards = [
  {
    id: 1,
    icon: "Factory",
    title: "What is a Factory Method?",
    description:
      "A Factory Method is a static method that is called using the class name and returns the instance of that class.",
    points: [],
  },

  {
    id: 3,
    icon: "Code",
    title: "Example of Factory Method",
    points: [],
    code: `class Zoom {
  static Zoom z;

  public static Zoom m1() {
    z = new Zoom();
    return z;
  }

  public static void main(String[] args) {
    Zoom z1 = Zoom.m1();
    Zoom z2 = z;
    System.out.println(z1);
    System.out.println(z2);
  }
}`,
  },
];

// Icon Map
const iconMap = {
  Factory: (
    <Factory className="text-purple-600 dark:text-purple-300" size={24} />
  ),

  Code: <Code className="text-green-600 dark:text-green-300" size={24} />,
};

const FactoryMethod = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Factory Method
        </h1>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-8">
        {factoryCards.map((card) => (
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

export default FactoryMethod;
