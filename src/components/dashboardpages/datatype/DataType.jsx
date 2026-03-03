import React from "react";
import { Database, Code, Layers } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";
import dataTypesImage from "../../../assets/datatype/Picture1.png";

const dataTypeCards = [
  {
    id: 1,
    icon: "Database",
    title: "Definition of Data Types",
    points: [
      "Every data has some type, and that type is known as a Data Type.",
      "Data type defines which type of data a variable can hold or store in memory.",
    ],
  },
  {
    id: 2,
    icon: "Layers",
    title: "Types of Data Types",
    points: ["1. Primitive Data Type", "2. Non-Primitive Data Type"],
  },
  {
    id: 3,
    icon: "Database",
    title: "Primitive Data Types",
    description:
      "These are the data types that will store only values To use these primitive data types, we have to follow certain rules",
    points: [
      "If we want to use a long value in our program, we will use L/l at the end of the value as a suffix.",
      "To differentiate in between float and double value, we will use F/f for float and D/d for double value as a suffix.",
      "Using D/d to denote double value is not mandatory, which means if we are not giving any suffix to a decimal value then that value will be considered as a double value. ",
      "In order to represent a char value, we will use single quotes for it, but it can contain only one character.",
      "For boolean values, we will always go for lower case; otherwise, we will get a compilation error.",
    ],
  },
  {
    id: 4,
    icon: "Layers",
    title: "Non-Primitive Data Types",
    description:
      "These are the data types that will store the objects only.Non-primitive data types (also called reference types) are types that refer to objects and do not store the actual data directly. They are created by the programmer (except for built-in ones like String, Array, etc.).Unlike primitive types (like int, char, etc.), non-primitive types store memory addresses (references) of objects.",
    points: [],
  },
];

const iconMap = {
  Database: (
    <Database className="text-purple-600 dark:text-purple-300" size={24} />
  ),
  Layers: <Layers className="text-purple-600 dark:text-purple-300" size={24} />,
  Code: <Code className="text-purple-600 dark:text-purple-300" size={24} />,
};

const DataType = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Data Types
        </h1>
      </div>

      <div className="flex flex-col gap-8">
        {/* Main Cards */}
        {dataTypeCards.map((card) => (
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
              <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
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
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {card.id === 2 && (
              <div className="mt-6 flex justify-center">
                <img
                  src={dataTypesImage}
                  alt="Types of Data Types"
                  className="w-full max-w-3xl rounded-xl shadow-md"
                />
              </div>
            )}
          </div>
        ))}

        {/* Primitive Types Table */}

        <div className="w-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-8 border-purple-600 hover:shadow-xl transition duration-300">
          <div className="flex items-center gap-3 mb-6">
            <Database
              className="text-purple-600 dark:text-purple-300"
              size={24}
            />
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Primitive Data Types in Java
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 dark:border-gray-700 text-sm">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700 text-left">
                  <th className="px-4 py-3 border">Data Type</th>
                  <th className="px-4 py-3 border">Size</th>
                  <th className="px-4 py-3 border">Range</th>
                  <th className="px-4 py-3 border">Wrapper Class</th>
                  <th className="px-4 py-3 border">Default Value</th>
                </tr>
              </thead>

              <tbody className="text-gray-800 dark:text-gray-200">
                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">byte</td>
                  <td className="px-4 py-3 border">1 byte</td>
                  <td className="px-4 py-3 border">
                    -2⁷ to 2⁷-1 (-128 to 127)
                  </td>
                  <td className="px-4 py-3 border">Byte</td>
                  <td className="px-4 py-3 border">0</td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">short</td>
                  <td className="px-4 py-3 border">2 bytes</td>
                  <td className="px-4 py-3 border">
                    -2¹⁵ to 2¹⁵-1 (-32768 to 32767)
                  </td>
                  <td className="px-4 py-3 border">Short</td>
                  <td className="px-4 py-3 border">0</td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">int</td>
                  <td className="px-4 py-3 border">4 bytes</td>
                  <td className="px-4 py-3 border">
                    -2³¹ to 2³¹-1 (-2147483648 to 2147483647)
                  </td>
                  <td className="px-4 py-3 border">Integer</td>
                  <td className="px-4 py-3 border">0</td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">long</td>
                  <td className="px-4 py-3 border">8 bytes</td>
                  <td className="px-4 py-3 border">-2⁶³ to 2⁶³-1</td>
                  <td className="px-4 py-3 border">Long</td>
                  <td className="px-4 py-3 border">0</td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">float</td>
                  <td className="px-4 py-3 border">4 bytes</td>
                  <td className="px-4 py-3 border">-3.4e38 to 3.4e38</td>
                  <td className="px-4 py-3 border">Float</td>
                  <td className="px-4 py-3 border">0.0</td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">double</td>
                  <td className="px-4 py-3 border">8 bytes</td>
                  <td className="px-4 py-3 border">-1.7e308 to 1.7e308</td>
                  <td className="px-4 py-3 border">Double</td>
                  <td className="px-4 py-3 border">0.0</td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">boolean</td>
                  <td className="px-4 py-3 border">Not Applicable</td>
                  <td className="px-4 py-3 border">
                    Not applicable (true/false)
                  </td>
                  <td className="px-4 py-3 border">Boolean</td>
                  <td className="px-4 py-3 border">false</td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">char</td>
                  <td className="px-4 py-3 border">2 bytes</td>
                  <td className="px-4 py-3 border">0 to 65535</td>
                  <td className="px-4 py-3 border">Character</td>
                  <td className="px-4 py-3 border">
                    0(represents blank spaces)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Code Example Card */}
        <div className="w-full bg-gray-900 text-gray-100 rounded-2xl p-6 shadow-lg border-l-8 border-purple-600">
          <div className="flex items-center gap-3 mb-4">
            <Code size={24} />
            <h2 className="text-2xl font-semibold">Example Program</h2>
          </div>

          <pre className="overflow-x-auto text-sm font-mono">
            {`class A {
        public static void main(String[] args) {
        byte a = 127;
        short b = 1234;
        int c = 1234567;
        long d = 123456756756L;
        float e = 12.12f;
        double f = 12.34;
        char g = 'a';
        boolean h = true;
    }
}`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default DataType;
