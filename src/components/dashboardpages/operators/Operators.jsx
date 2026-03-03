import React from "react";
import { Calculator, RefreshCcw, GitBranch } from "lucide-react";
import { TiInputChecked } from "react-icons/ti";

const operatorCards = [
  {
    id: 1,
    icon: "Calculator",
    title: "Operator Definition & Types",
    description:
      "Operators are the special symbols using which we can perform certain operations on operands.There are 3 types of operator present in java and these categorization has been done on the basis of how many operands we are using.",
    points: [
      "Unary Operator ",
      "Binary Operator",
      "Ternary Operator",
    ],
  },

  {
    id: 2,
    icon: "RefreshCcw",
    title: "Unary Operators",
    description:
      "Whenever we are performing any operation using only one operand, it is known as Unary Operator.",
    points: [
      "Increment Operator (++): It is a type of operator when used, will always increase the value of the variable by adding 1 to it. There are 2 types of increment operation.", 
      "1.Pre-Increment (++x) : In pre-increment, first the value will be increased then after it will get assigned.",
      "2.Post-Increment (x++) : In post increment first the value will be assigned then after it will get incremented.",
      "Decrement Operator (--) : It is a type of operator when used will always decrease the value of the variable by substracting 1 to it. There are 2 types of Decrement operation.",
      "1.Pre-Decrement Operation(--x) : Whenever we are performing pre-decrement operation then it will first decrease the value then after it will assign.",
      "2.Post-Decrement Operation(x--) : Whenever we are performing post-decrement operation then it will first assign the value thenafter it will get decremented.",
      "Bitwise Complement (~) : In bitwise compliment it will first add 1 to the value then it will change the symbol of the final output.",
      "Boolean Complement (!) : In Boolean compliment it will just change the Boolean value from true to false and false to true.",
    ],
    code: `// Pre-Increment
class AA
{	 
	public static void main(String [] args)
	{
		int x=10;
		int y=++x;
		System.out.println(x);
		System.out.println(yc);
	}
}

// Post-Increment
class AA
{	 
	public static void main(String [] args)
	{
		int x=10;
		int y=x++;
		System.out.println(x);
		System.out.println(y);		
	}
}


// Pre-Decrement
class Demo
{
  public static void main(String [] args)
  {
     int x=2;
     int y=--x;
     System.out.println(x);//1
     System.out.println(y);//1
  }
}

// Post-Decrement
class Demo
{
  public static void main(String [] args)
  {
     int x=2;
     int y=x--;
     System.out.println(x);//1
     System.out.println(y);//2
  }
}


// Bitwise Complement
class AA
{	 
	public static void main(String [] args)
	{
		int x=~10;
		System.out.println(x);
	}
}


// Boolean Complement
class AA
{	 
	public static void main(String [] args)
	{
		boolean x=!true;
		System.out.println(x);//false
	}
}`
  },
  {
    id: 3,
    icon: "Calculator",
    title: "Binary Operators",
    description:
      "Binary operators are the operators that will be used to perform operation with 2 operands.",
    points: [
      "Arithmetic Operators : These are the operators that will perform arithmetic operations like addition, subtraction,  etc.  They are:-	'+' :-add 	'-' :-subtract	 '*' :-multiply 	'/' :-divide '%' :-modulo",
      "When we are using mod or divide operator both will perform division operation but the outputwill be different because mod will always take remainder as the output and divide will take quotient as the output.",
      "String Concatenation : It is a process of merging two operand where both the operands can be string or any one of the the operand must be a string value.",
      "-->In order to perform string concatenation we will be using add/plus (+) operator and it is also known as Overloaded operator because it can perform both addition and concatenation  simultaneously in the same line.",
      "Assignment Operator : It is a type of operator which will assign value to the variable and variable to the object. For primitive it will be value to variable *(right to left) and for non-primitive it will be variable to object  *(left to right).",
      "Relational Operators : These are the operators which will be used to check the relationship between 2 operands like '>' :-greater than '<' :-lesser than",
      "Some compound relational operator are:-	'>=' :-greater than equal to '<=' :-lesser than equal to",
      "The output of the Relational operator will always be in the form of Boolean expression.",
      "Equality Operators : It is a type of operator which will be checking whether both the operand are equal or not. If it is same then the output will be true otherwise false. Equality operator's output will also be in the boolean expression. It is applicable for both primitive as well as non primitive data type.",
      "Not equal Operators : It is type of operator which will be checking whether the operand are not equal or same. If not equal then it will give true as the output other wise false. Not equality operator's output will also be in the boolean expression. It is applicable for both primitive as well as non primitive data type.",
      "Bitwise Operators : There are 3 types of BITWISE operator. 1.Bitwise AND (&) 2.Bitwise OR (|)  3.Bitwise XOR (^)",
      "1.Bitwise AND (&) : In bitwise AND operator it will give us true as the output if both the operands output is true otherwise false. ",
      "2.Bitwise OR (|) : In bitwise OR operator it will give us true if any one of the operands output is true otherwise false.",
      "3.Bitwise XOR (^) : In bitwise XOR operator it will give as true if both the operands output are different.",
      "Logical Operators : In logical operator the execution of the 2nd operand is based on the output of the first operand. There are 2 types of Logical Operator:- 1.Logical AND (&&)  2.Logical OR (||)",
      "1.Logical AND (&&) : In logical AND operator the 2nd operand will be executed if and only if(iff) the output of the first operand is true.",
      "2.Logical OR (||) : In logic OR operator the 2nd operand will only be executed iff the output of the first operand is false.",

    ],
    code: `// Arithmetic Operators
class AA
{	 
	public static void main(String [] args)
	{
		int a=10;
		int b=2;
		System.out.println(a+b);  //12
		System.out.println(a-b);  //8
		System.out.println(a*b);  //20
		System.out.println(a/b);  //5
		System.out.println(a%b);  //0
	}
}

// String Concatenation
String s1="Mutton"+"Keema";
System.out.println(s1); //MuttonKeema

String s2="Chicken"+65;
System.out.println(s2); //Chicken65

String s3=5+"Star";
System.out.println(s3); //5Star

String s=10+20+"Hello"+10+20;
System.out.println(s); //-------->30Hello1020

// Relational Operators
boolean b1=10>2;
System.out.println(b1); //true

boolean b2=10<2;
System.out.println(b2); //false

boolean b3=10>=10;
System.out.println(b3); //true

boolean b4=10<=1;
System.out.println(b4); //false

// Equality Operators
boolean x=(100==100);
System.out.println(x); //true

boolean y=(2==1);
System.out.println(y);  //false

// Not equal Operators
boolean x=(100!=100);
System.out.println(x); //false

boolean y=(2!=1);
System.out.println(y);  //true

// Bitwise AND (&)
boolean b=(10>2) & (12!=12);
		System.out.println(b);	//false
		 
		boolean b1=(10>2) & (12==12);
		System.out.println(b1); //true

 // Bitwise OR (|)
    boolean b=(10>2) | (12!=12);
		System.out.println(b);	//true
		 
		boolean b1=false | false;
		System.out.println(b1); //false

// Bitwise XOR (^)
    boolean b=true ^ false;
		System.out.println(b);	//true
		 
		boolean b1=(2<=3) ^ (0==0);
		System.out.println(b1); //false
   

// Logical AND (&&)
    boolean b=(10>2) && (12!=12);
		System.out.println(b);	//false
		 
		boolean b1=(10>2) && (12==12);
		System.out.println(b1); //true
    
// Logical OR (||)
    boolean b=(10>2) || (12!=12);
		S ystem.out.println(b);	//true
		 
		boolean b1=(10<2) || (12!=12);
		System.out.println(b1); //false
}`
  },
  {
    id: 4,
    icon: "GitBranch",
    title: "Ternary Operator",
    description:
      "Whenever we are using 3 operands to perform any operation then it is known as Ternary Operator.",
    points: [
      "Also known as Conditional Operator (?:)",
      "Syntax: (condition)?Statement1:Statement2;",
      "If the output of the condition is true then the statement 1 will be executed and when the output of the condition is false then statement 2 will be executed.",
    ],
    code: `int s=(1>0)?1000:2000;
System.out.println(s); //1000

String x=(false)?"Subhadeep":"Jspiders";
System.out.println(x); //Jspiders`
  },
];

const iconMap = {
  Calculator: <Calculator className="text-purple-600" size={24} />,
  RefreshCcw: <RefreshCcw className="text-purple-600" size={24} />,
  GitBranch: <GitBranch className="text-purple-600" size={24} />,
};

const Operators = () => {
  return (
    <div className="min-h-screen w-full py-18 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 dark:text-purple-300">
          Operators
        </h1>
      </div>

      <div className="flex flex-col gap-8">
        {operatorCards.map((card) => (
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

            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {card.description}
            </p>

            <ul className="space-y-3 mb-6">
              {card.points.map((point, index) => (
                <li key={index} className="flex gap-3">
                  <TiInputChecked className="text-green-500 mt-1" size={20} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {card.code && (
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                {card.code}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Operators;