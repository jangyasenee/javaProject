import React from "react";
import { Shield, Lock, FileCode, Layers, Code } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";
import modifierImg from "../../../assets/modifiers/Picture1.png"

const modifiersCards = [
  {
    id: 1,
    icon: "Shield",
    title: "Access Modifiers",
    description:
      "Control the accessibility or scope of classes, methods and variables.",
    points: [
      "Public: Accessible from anywhere.",
      "Private: Accessible only within declared class.",
      "Protected: Accessible within same package and subclasses.",
      "Default(No Modifier): Accessible within same package.",
      "public > protected > default > private",
      " while coming from parent to child class, the scope of access modifier should increase but should not decrease",
      "parent class method modifier --> public    protected             default",
      "child class method modifier  --> public    public/protected      public/protected/default",
      "Note:- Note: private modifier cant be overridden "
    ],
    code: `class Demo {
  protected void m1() { }
}

class Test extends Demo {
  public void m1() { }
}`,
  },
  {
    id: 2,
    icon: "Lock",
    title: "Non-Access Modifiers (Provide additional functionality)",
    description:
      "Final: Prevents modification (e.g., final class cannot be inherited, final method cannot be overridden",
    points: [
      "Final Class: if a class is declared as final then we cant create child class of that class or inheritance is not possible",
      "Final Method: if a method is declared as final, we cant override that method because its implementations get fixed",
      "Final Variable: if a variable is declared as final we cant change the value of that variable ",
      "Note: every method present inside final class i by default final but variables need not be final",
    ],
    code: `final class Demo { }

        class Test extends Demo 
        {

         } // Compile Time Error


// Final method

class Demo
{
	public final void m1()
	{

	}
}
class Test extends Demo
{
	public void m1()

	{
	}
}

// Final variable

class Demo
{
	static final  int x =10;
	public static void main(String[] args)
	{
		x=20;
		System.out.println(x);
	}
}
}`,
  },
  {
    id: 3,
    icon: "Layers",
    title: "Abstract Modifier",
    description:
      "Used with abstract classes and abstract methods.",
    points: [
      "Abstract Class :-Abstract class is a class whose object cant be created . Abstract class can contain abstract method as well as concrete method(normal method) ",
      "Abstract method :- if a method is abstract then class must be abstract , but if a class is abstract then method need not be abstract",
      "Abstract Variable :- Abstract modifier is not applicable for variable. If a method is abstract then class must be abstract , but if a class is abstract then method need not be abstract",
    ],
    code: `abstract class Demo {
  public void m1() { }     // Normal Method
  abstract void m2();      // Abstract Method
}
abstract class can contain zero no of abstract method 

abstract class Demo {
  public void m1() //normal method
  {
  
  }
  Accessing non static method of abstract class
-----------------------------------------------

 abstract class Demo
{
	public void m1() 
	{
		System.out.println("Hii");
	}
}

class Test extends Demo
{
	public static void main(String[] args)
	{
		Test t =new Test();
		t.m1();
	}
}

}`,
  },
  {
    id: 4,
    icon: "",
    title: "Other Non-access Modifiers",
    description: "",
    points: [
      "Static: Belongs to the class rather than an instance.",
      "Transient: Skips serialization of variables.",
      "Synchronized: Ensures thread safety for methods.",
      "Volatile: Ensures variable updates are visible across threads.",
    ],
  },
];

const iconMap = {
  Shield: <Shield className="text-blue-600 dark:text-blue-300" size={24} />,
  Lock: <Lock className="text-red-600 dark:text-red-300" size={24} />,
  Layers: <Layers className="text-orange-600 dark:text-orange-300" size={24} />,
  FileCode: <FileCode className="text-green-600 dark:text-green-300" size={24} />,
  Code: <Code className="text-purple-600 dark:text-purple-300" size={24} />,
};

const Modifiers = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Modifiers
        </h1>
      </div>
      <div className="mb-12">
        <img
          src={modifierImg}
          alt="Modifiers Image"
          className="w-full rounded-lg shadow-md "
        />
      </div>

      {/* ===== Cards ===== */}
      <div className="flex flex-col gap-8">
        {modifiersCards.map((card) => (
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
              <p className="text-gray-700 dark:text-gray-300 mb-5 leading-relaxed">
                {card.description}
              </p>
            )}

            {/* Points */}
            <ul className="space-y-3 mb-6">
              {card.points &&
                card.points.map((point, index) => (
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

            {/* Code Block */}
            {card.code && (
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono whitespace-pre-wrap">
                {card.code}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Modifiers;