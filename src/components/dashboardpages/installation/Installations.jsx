import React from "react";
import { Download, Settings, PlayCircle, Code } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";

const installationCards = [
  {
    id: 1,
    icon: "Download",
    title: "Download and Install JDK",
    points: [
      "Go to the official Oracle website or OpenJDK provider.",
      "Download the latest version of JDK suitable for your OS.",
      "Run the installer and follow installation steps.",
      "Verify installation using: java -version in terminal.",
    ],
  },
  {
    id: 2,
    icon: "Settings",
    title: "Setting Up Environment Variables",
    points: [
      "Open System Properties → Advanced → Environment Variables.",
      "Create a new system variable named JAVA_HOME.",
      "Set JAVA_HOME to your JDK installation path.",
      "Add %JAVA_HOME%\\bin to the Path variable.",
      "Verify using: javac -version in terminal.",
    ],
  },
  {
    id: 3,
    icon: "PlayCircle",
    title: "Writing and Running First Java Program",
    points: [
      "Create a file named HelloWorld.java.",
      "Write a simple main method.",
      "Compile using: javac HelloWorld.java.",
      "Run using: java HelloWorld.",
    ],
  },
  {
    id: 4,
    icon: "Code",
    title: "Using IDEs (Eclipse, IntelliJ IDEA, VS Code)",
    points: [
      "Download and install your preferred IDE.",
      "Create a new Java project.",
      "Write and run Java programs easily with built-in tools.",
      "Use debugger and extensions for better development.",
    ],
  },
];

const iconMap = {
  Download: <Download className="text-purple-600 dark:text-purple-300" size={24} />,
  Settings: <Settings className="text-purple-600 dark:text-purple-300" size={24} />,
  PlayCircle: <PlayCircle className="text-purple-600 dark:text-purple-300" size={24} />,
  Code: <Code className="text-purple-600 dark:text-purple-300" size={24} />,
};

const Installations = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
           Installation 
        </h1>
      </div>

      {/* Cards Section */}
      <div className="flex flex-col gap-8">
        {installationCards.map((card) => (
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

            {/* Points */}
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
      </div>
    </div>
  );
};

export default Installations;