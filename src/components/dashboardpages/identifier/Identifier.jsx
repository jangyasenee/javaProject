import React from "react";
import { Type, CheckCircle, XCircle, BookOpen } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";

const identifierCards = [
  {
    id: 1,
    icon: "Type",
    title: "Definition of Identifiers",
    description:
      "An identifier is the name used to identify classes, methods, variables, labels, and other user-defined elements in Java. In simple terms, identifiers are the names you give to elements in your program.",
    points: [],
  },
  {
    id: 2,
    icon: "BookOpen",
    title: "Rules for Naming Identifiers",
    description:
      "Java has strict rules for naming identifiers. If you break any rule, the compiler will throw an error.",
    points: [
      " ✔️ Can contain letters (A-Z, a-z), digits (0-9), underscores (_), and dollar signs ($).",
      " ❌ Cannot start with a digit.",
      " ❌ Cannot use Java reserved keywords (e.g., int, class, public).",
      " ✔️ Can be of any length.",
      " ✔️ Java is case-sensitive (name and Name are different).",
      " ✔️ Unicode characters are allowed (avoid unless necessary).",
      " ❌ No spaces allowed in identifiers.",
    ],
  },
  {
    id: 3,
    icon: "CheckCircle",
    title: "Valid Identifier Examples",
    points:[],
    code: `
      int age;
      String studentName;
      double _salary;
      float $bonus;
      boolean isValid;`,
  },
  {
    id: 4,
    icon: "XCircle",
    title: "Invalid Identifier Examples",
    points:[],
    code: `
      int 1stNumber; // Starts with a digit"
      String full name; // Contains space"
      float class; // 'class' is a reserved keyword`,
    
  },
];

const iconMap = {
  Type: <Type className="text-purple-600 dark:text-purple-300" size={24} />,
  BookOpen: <BookOpen className="text-purple-600 dark:text-purple-300" size={24} />,
  CheckCircle: <CheckCircle className="text-green-600 dark:text-green-400" size={24} />,
  XCircle: <XCircle className="text-red-500 dark:text-red-400" size={24} />,
};

const Identifier = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Identifiers
        </h1>
      </div>

      {/* Cards Section */}
      <div className="flex flex-col gap-8">
        {identifierCards.map((card) => (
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

            {card.points.length > 0 && (
              <ul className="space-y-3">
                {card.points.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-800 dark:text-gray-200"
                  >
                    <TiInputChecked
                      className="text-green-500 mt-1"
                      size={20}
                    />
                    <span className="font-mono text-sm">{point}</span>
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

        <div className="w-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-8 border-purple-600 hover:shadow-xl transition duration-300">
          
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="text-purple-600 dark:text-purple-300" size={24} />
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Java Naming Conventions (CamelCase, PascalCase)
            </h2>
          </div>

          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Java developers follow standard naming conventions for readability and consistency:
          </p>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 dark:border-gray-700 text-sm">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700 text-left">
                  <th className="px-4 py-3 border">Element</th>
                  <th className="px-4 py-3 border">Convention</th>
                  <th className="px-4 py-3 border">Style Example</th>
                  <th className="px-4 py-3 border">Description</th>
                </tr>
              </thead>

              <tbody className="text-gray-800 dark:text-gray-200">
                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">Class</td>
                  <td className="px-4 py-3 border">PascalCase</td>
                  <td className="px-4 py-3 border font-mono bg-gray-100 dark:bg-gray-900">
                    StudentInfo
                  </td>
                  <td className="px-4 py-3 border">
                    First letter of each word capitalized
                  </td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">Interface</td>
                  <td className="px-4 py-3 border">PascalCase</td>
                  <td className="px-4 py-3 border font-mono bg-gray-100 dark:bg-gray-900">
                    Runnable, Serializable
                  </td>
                  <td className="px-4 py-3 border">
                    Same as class naming
                  </td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">Method</td>
                  <td className="px-4 py-3 border">camelCase</td>
                  <td className="px-4 py-3 border font-mono bg-gray-100 dark:bg-gray-900">
                    getStudentName()
                  </td>
                  <td className="px-4 py-3 border">
                    Starts lowercase, then CapitalWords
                  </td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">Variable</td>
                  <td className="px-4 py-3 border">camelCase</td>
                  <td className="px-4 py-3 border font-mono bg-gray-100 dark:bg-gray-900">
                    totalMarks
                  </td>
                  <td className="px-4 py-3 border">
                    Same as method naming
                  </td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">Constant</td>
                  <td className="px-4 py-3 border">UPPER_SNAKE_CASE</td>
                  <td className="px-4 py-3 border font-mono bg-gray-100 dark:bg-gray-900">
                    MAX_SPEED
                  </td>
                  <td className="px-4 py-3 border">
                    All caps with underscores
                  </td>
                </tr>

                <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-4 py-3 border">Package</td>
                  <td className="px-4 py-3 border">lowercase</td>
                  <td className="px-4 py-3 border font-mono bg-gray-100 dark:bg-gray-900">
                    com.example.school
                  </td>
                  <td className="px-4 py-3 border">
                    Only lowercase with dots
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

export default Identifier;