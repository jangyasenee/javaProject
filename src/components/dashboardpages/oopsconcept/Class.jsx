import React from "react";
import { BookOpen, Box, Layers, Code } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";

const classCards = [
  {
    id: 1,
    icon: "BookOpen",
    title: "What is a Class?",
    description:
      "A class is a blueprint for creating objects. It defines properties (variables) and behaviours (methods) that its objects will have. Classes are fundamental to Java's Object-Oriented Programming paradigm.",
    points: [],
  },

  {
    id: 2,
    icon: "Code",
    title: "Syntax of a Class",
    description: "",
    points: [],
    code: `class ClassName {
   int value;

   ClassName(int v){
      value = v;
   }

   void display(){
      System.out.println("Value: " + value);
   }

   static class NestedClass{
      void show(){
         System.out.println("Inside static Nested Class");
      }
   }

   public static void main(String[] args){
      ClassName obj = new ClassName(10);
      obj.display();

      ClassName.NestedClass ob = new ClassName.NestedClass();
      ob.show();
   }
}`
  },

  {
    id: 3,
    icon: "Layers",
    title: "Types of Classes",
    description: "Java provides different types of classes.",
    points: [
      "Concrete Class : A normal class that is fully implemented and can be instantiated.It contains constructors, fields, access modifiers, and can be extended by other classes.",
      "Abstract Class :	A class that cannot be instantiated and serves as a blueprint for subclasses.",
      "It contains both abstract methods (methods without implementation) and concrete methods (methods with implementation).",
    	"It Must be extended by subclasses to implement abstract methods.",
       "It provides a common structure for related classes.",
      "Final Class :A class declared using the final keyword and it cannot be extended by any other class.",
      "It ensures class behaviour remains unchanged and protected from modifications",
   	"It can contain final methods and final variables",
	"The Final Class cannot be inherited, Final Methods cannot be overridden in subclasses, and Final Variables values cannot be changed after initialization.",
    ],
    code: `// Concrete Class
public class ConcreteClass{
   void display(){
      System.out.println("This is a concrete class");
   }

   public static void main(String[] args){
      ConcreteClass obj = new ConcreteClass();
      obj.display();
   }
}

// Abstract Class
abstract class Animal{
   abstract void makeSound();

   void sleep(){
      System.out.println("Sleeping...");
   }
}

class Dog extends Animal{
   void makeSound(){
      System.out.println("Dog barks!");
   }
}

class Main{
   public static void main(String[] args){
      Dog myDog = new Dog();
      myDog.makeSound();
      myDog.sleep();
   }
}

// Final Class
final class Constants {
   final int MAX_SPEED = 120;
   String brand = "Audi";

   final void displaySpeed() {
      System.out.println("Maximum Speed: " + MAX_SPEED);
   }

   void displayBrand() {
      System.out.println("Brand Name: " + brand);
   }
}

class TestFinal {
   public static void main(String[] args) {
      Constants obj = new Constants();
      obj.displaySpeed();
      obj.displayBrand();
   }
}`
  },

  {
    id: 4,
    icon: "Box",
    title: "Inner Classes",
    description:
      "A class within another class is called a nested class. It helps in better organization and encapsulation.There are four types of nested classes:",
    points: [
      "Static Inner Class : It is defined using the static keyword inside a class and access only static members of the outer class.It does not require an instance of the outer class to be created.",
      "Non-Static Inner Class:A regular class inside another class.Requires an instance of the outer class to be created.",
      "Local Inner Class : Defined inside a method.Accessible only within the method where it is defined.",
      "Anonymous Inner Class : A class without a name.Used for implementing interfaces or extending classes inline.",
    ],
    code: `// Static Nested Class
class OuterClass {
   static class NestedClass {
      void display() {
         System.out.println("Inside Static Nested Class");
      }
   }

   public static void main(String[] args) {
      OuterClass.NestedClass obj = new OuterClass.NestedClass();
      obj.display();
   }
}

// Non-Static Inner Class
class OuterClass2 {
   class InnerClass {
      void display() {
         System.out.println("Inside Inner Class");
      }
   }

   public static void main(String[] args) {
      OuterClass2 outer = new OuterClass2();
      OuterClass2.InnerClass inner = outer.new InnerClass();
      inner.display();
   }
}

// Local Inner Class
class OuterClass3 {
   void outerMethod() {
      class LocalClass {
         void display() {
            System.out.println("Inside Local Inner Class");
         }
      }

      LocalClass localObj = new LocalClass();
      localObj.display();
   }

   public static void main(String[] args) {
      OuterClass3 outer = new OuterClass3();
      outer.outerMethod();
   }
}

// Anonymous Inner Class
interface MyInterface {
   void display();
}

class OuterClass4 {
   public static void main(String[] args) {
      MyInterface obj = new MyInterface() {
         public void display() {
            System.out.println("Inside Anonymous Inner Class");
         }
      };
      obj.display();
   }
}`
  },
];

const iconMap = {
  BookOpen: <BookOpen className="text-purple-600" size={24} />,
  Code: <Code className="text-blue-600" size={24} />,
  Layers: <Layers className="text-green-600" size={24} />,
  Box: <Box className="text-orange-600" size={24} />,
};

const Class = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Classes
        </h1>
      </div>

      <div className="flex flex-col gap-8">
        {classCards.map((card) => (
          <div
            key={card.id}
            className="w-full bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-l-8 border-purple-600"
          >
            <div className="flex items-center gap-3 mb-4">
              {iconMap[card.icon]}
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {card.title}
              </h2>
            </div>

            {card.description && (
              <p className="text-gray-700 dark:text-gray-300 mb-5">
                {card.description}
              </p>
            )}

            {card.points.length > 0 && (
              <ul className="space-y-3 mb-6">
                {card.points.map((point, index) => (
                  <li key={index} className="flex gap-3">
                    <TiInputChecked
                      className="text-green-500 mt-1"
                      size={20}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            {card.code && (
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono">
                {card.code}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Class;