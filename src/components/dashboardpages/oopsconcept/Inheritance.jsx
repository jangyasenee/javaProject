import React from "react";
import { GitBranch, Layers, Link, Network, ShieldOff } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";
import singleInheritanceImg from "../../../assets/inheritance/Picture1.png";
import multiLevelInheritanceImg from  "../../../assets/inheritance/Picture2.png";
import hierarchicalInheritanceImg from "../../../assets/inheritance/Picture3.png";
import hybridInheritanceImg from "../../../assets/inheritance/Picture4.png";

const inheritanceCards = [
  {
    id: 1,
    icon: "GitBranch",
    title: "What is Inheritance?",
    description:
      "Inheritance allows a class to acquire properties and behaviours from another class. It promotes code reusability, reduces redundancy, and enhances maintainability.",
    points: [
      `There are 5 type of Inheritance present in java and they are:-
1.Single Inheritance
2.Multi Level Inheritance
3.Multiple Inheritance
4.Hierarchical Inheritance
5.Hybrid Inheritance
`,
    ],
  },
  {
    id: 2,
    icon: "Link",
    title: "1. Single Inheritance",
    description:
      "Single inheritance occurs when a child class (subclass) inherits from only one parent class (superclass).",
    points: [],
    code: `// Single Inheritance
class Parent {
   void show() {
      System.out.println("Parent class method");
   }
}

class Child extends Parent {
   void display() {
      System.out.println("Child class method");
   }

   public class Main {
   public static void main (String[] args){
   Child obj = new Child();
   obj.show(); // inherited from parent
   obj.display(); // child's own method
  }
}`,
  },
  {
    id: 3,
    icon: "Layers",
    title: "2. Multi-Level Inheritance",
    description:
      "Multi-level inheritance occurs when a class inherits from another class, which in turn inherits from another class (forming a chain).",
    points: [],
    code: `// Multi-Level Inheritance
class GrandParent {
    void greet() {
        System.out.println("Hello from GrandParent");
    }
}

class Parent extends GrandParent {
    void display() {
        System.out.println("Hello from Parent");
    }
}

class Child extends Parent {
    void show() {
        System.out.println("Hello from Child");
    }
}

public class Main {
    public static void main(String[] args) {
        Child obj = new Child();

        obj.greet();    // Inherited from GrandParent
        obj.display();  // Inherited from Parent
        obj.show();     // Child's own method
    }
}
}`,
  },
  {
    id: 4,
    icon: "ShieldOff",
    title: "3. Multiple Inheritance (Not Supported with Classes)",
    description:
      "Multiple inheritance allows a class to inherit from more than one superclass. However, Java does NOT support multiple inheritance with classes to avoid ambiguity issues, Interfaces can be used to achieve multiple inheritance.",
    points: [],
    code: `// Multiple Inheritance using Interface
interface A {
   void methodA();
}

interface B {
   void methodB();
}

class C implements A, B {
   public void methodA() {
      System.out.println("Method from A");
   }

   public void methodB() {
      System.out.println("Method from B");
   }
     public class Main {
   public static void main (String[] args){
   C obj = new C();
   obj.methodA();
   obj.methodB();
  }
  
}`,
  },
  {
    id: 5,
    icon: "Network",
    title: "4. Hierarchical Inheritance",
    description:
      "Hierarchical inheritance occurs when multiple child classes inherit from the same parent class.",
    points: [],
    code: `// Hierarchical Inheritance
class Parent {
   void message() {
      System.out.println("Parent class method");
   }
}

class Child1 extends Parent {
void show1()
 System.out.println("Child1 method");

}
class Child2 extends Parent {
void show2()
System.out.println("Child2 method");
}
public class Main {
   public static void main (String[] args){
   Child1 obj1 =  new Child1();
   Child2 obj2 =  new Child2();

   obj1.message(); // inherited from parent
   obj1.show1(); // child1's own method

   obj2.message(); // inherited from parent
   obj2.show2();  // child2's own method

   }
}
`,
  },
  {
    id: 6,
    icon: "GitBranch",
    title: "5. Hybrid Inheritance (Not supported directly in Java)",
    description:
      "Hybrid inheritance is a combination of two or more types of inheritance. Java does not support hybrid inheritance directly with classes when multiple Inheritance is there,but interfaces can be used to achieve it.",
    points: [],
    code: `Example (Using Interfaces):
interface A {
    void methodA();
}

interface B {
    void methodB();
}

class C {
    void methodC() { System.out.println("Method from C"); }
}

class D extends C implements A, B {
    public void methodA() { System.out.println("Method from A"); }
    public void methodB() { System.out.println("Method from B"); }
}

public class Main {
    public static void main(String[] args) {
        D obj = new D();
        obj.methodA();
        obj.methodB();
        obj.methodC();
    }
}
However, you can simulate hybrid inheritance in Java using hierarchical and multi-level inheritance with the help of a single base class.

Example: Hybrid Inheritance Without Interfaces or Multiple Inheritance
// Parent class (Base class)
class A {
    void methodA() {
        System.out.println("Method from Class A");
    }
}

// Intermediate class inheriting from A (Multi-level inheritance)
class B extends A {
    void methodB() {
        System.out.println("Method from Class B");
    }
}

// Another subclass inheriting from A (Hierarchical inheritance)
class C extends A {
    void methodC() {
        System.out.println("Method from Class C");
    }
}

// Subclass inheriting indirectly from both A and B
class D extends B {
    void methodD() {
        System.out.println("Method from Class D");
    }
}

public class Main {
    public static void main(String[] args) {
        D obj = new D();
        obj.methodA(); // Inherited from A
        obj.methodB(); // Inherited from B
        obj.methodD(); // D's own method

        C objC = new C();
        objC.methodA(); // Inherited from A
        objC.methodC(); // C's own method
    }
}`
  },
 
];

// Icon Map
const iconMap = {
  GitBranch: (
    <GitBranch className="text-purple-600 dark:text-purple-300" size={24} />
  ),
  Layers: <Layers className="text-blue-600 dark:text-blue-300" size={24} />,
  Link: <Link className="text-green-600 dark:text-green-300" size={24} />,
  Network: (
    <Network className="text-orange-600 dark:text-orange-300" size={24} />
  ),
  ShieldOff: <ShieldOff className="text-red-500 dark:text-red-400" size={24} />,
};

const Inheritance = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Inheritance
        </h1>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-8">
        {inheritanceCards.map((card) => (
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
            {card.code && (
  <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono mt-6 whitespace-pre-wrap">
    {card.code}
  </pre>
)}

            {card.id === 2 && (
              <div className="mt-4">
                <img
                  src={singleInheritanceImg}
                  alt="Single Inheritance Image"
                  className="w-[20%] rounded-lg shadow-md"
                />
              </div>
            )}
             {card.id === 3 && (
              <div className="mt-4">
                <img
                  src={multiLevelInheritanceImg}
                  alt="multi-level Inheritance Image"
                  className="w-[20%] rounded-lg shadow-md"
                />
              </div>
            )}
            {card.id === 5 && (
              <div className="mt-4">
                <img
                  src={hierarchicalInheritanceImg}
                  alt="Hierarchical Inheritance Image"
                  className="w-[30%] rounded-lg shadow-md"
                />
              </div>
            )}
            {card.id === 6 && (
              <div className="mt-4">
                <img
                  src={hybridInheritanceImg}
                  alt="Hybrid Inheritance Image"
                  className="w-[30%] rounded-lg shadow-md"
                />
              </div>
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
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default Inheritance;
