import React from "react";
import { Code, Layers } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";

const typeCastingCards = [
  {
    id: 1,
    icon: "Layers",
    title: "TYPE CASTING",
    points: [
      "The process of converting one data type value into another data type is known as Typecasting.",
      "It is mostly applied to primitive data types (except boolean).",
      "This process is also called Primitive Data Type Casting.",
      "There are 2 types of Typecasting in Java:",
      "a. Implicit Type Casting",
      "b. Explicit Type Casting",
    ],
  },
  {
    id: 2,
    icon: "Layers",
    title: "IMPLICIT TYPE CASTING",
    points: [
      "Also known as: Widening or Upcasting",
      "When a smaller data type is converted into a bigger data type automatically by the compiler.",
      "There is no loss of data.",
      "Happens in this order:",
      "byte → short → int → long → float → double",
    ],
  },
  {
    id: 3,
    icon: "Layers",
    title: "Explicit Type Casting",
    points: [
      "Also known as: Narrowing or Downcasting",
      "When a bigger data type is converted into a smaller data type manually by the programmer.",
      "There may be loss of data (especially fractional or overflow values).",
      "This typecasting requires the use of type in brackets.",
    ],
  },
];

const iconMap = {
  Layers: <Layers className="text-purple-600 dark:text-purple-300" size={24} />,
};

const TypeCasting = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Type Casting
        </h1>
      </div>

      <div className="flex flex-col gap-8">
        {/* Cards */}
        {typeCastingCards.map((card) => (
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

            <ul className="space-y-3">
              {card.points.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-gray-800 dark:text-gray-200"
                >
                  <TiInputChecked className="text-green-500 mt-1" size={20} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Example Section */}
        <div className="w-full bg-gray-900 text-gray-100 rounded-2xl p-6 shadow-lg border-l-8 border-purple-600">
          <div className="flex items-center gap-3 mb-4">
            <Code size={24} />
            <h2 className="text-2xl font-semibold">Example Programs</h2>
          </div>

          <pre className="overflow-x-auto text-sm font-mono">
{`// Implicit Type Casting
int a = 10;
double b = a;  // Automatically converted
System.out.println(a); // 10
System.out.println(b); // 10.0

// Common Question
long a1 = 12L;
float d = a1;
System.out.println(a1); // 12
System.out.println(d);  // 12.0

// Explicit Type Casting
double d1 = 10.99;
int a2 = (int) d1;  // Manually cast double to int
System.out.println(a2); // 10 (decimal part lost)`}
          </pre>
        </div>

        {/* Summary Table */}
        <div className="w-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-8 border-purple-600 hover:shadow-xl transition duration-300">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
            Summary Table
          </h2>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 dark:border-gray-700 text-sm">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700 text-left">
                  <th className="px-4 py-3 border">Type</th>
                  <th className="px-4 py-3 border">Also Called</th>
                  <th className="px-4 py-3 border">Who Does It?</th>
                  <th className="px-4 py-3 border">Data Loss?</th>
                  <th className="px-4 py-3 border">Example</th>
                </tr>
              </thead>

              <tbody className="text-gray-800 dark:text-gray-200">
                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">Implicit Casting</td>
                  <td className="px-4 py-3 border">Widening / Upcasting</td>
                  <td className="px-4 py-3 border">Compiler</td>
                  <td className="px-4 py-3 border">❌ No</td>
                  <td className="px-4 py-3 border">int → double</td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">Explicit Casting</td>
                  <td className="px-4 py-3 border">Narrowing / Downcasting</td>
                  <td className="px-4 py-3 border">Programmer</td>
                  <td className="px-4 py-3 border">✅ Yes</td>
                  <td className="px-4 py-3 border">double → int</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypeCasting;