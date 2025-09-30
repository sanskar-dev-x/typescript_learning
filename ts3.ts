// Function Types
// Function types let you describe the shape of a
// function — including its parameters and return type

/*
// Optional and Default Parameters

function a(name:string, age:number, cb:(dob:string)=>void){
    console.log("NAME : ", name)
    console.log("AGE : ", age)
    cb("31/12/2003")
}

function b(dob: string):void{
    console.log("DATE OF BIRTH : ", dob)
}

a("Sanskar", 21, b);
*/

// Rest paramenter
// all the parameters while be collected in an array

/*
function sum(...args: number[]): number {
  const total = args.reduce((acc: number, num: number) => {
    return num + acc;
  }, 0);

  return total;
}

console.log(sum(1, 2, 3, 4, 5, 6, 7, 8));
*/

// Spread operator
// Used to expand arrays or objects into individual
// elements/properties, or to create a copy

/*
let arr1 = [1,2,3,4,5]
let arr2 = [...arr1,6,7]

const obj1 = { name: "Sanskar", age: 21 };
const obj2 = { ...obj1, gender: "male" };
// { name: 'Sanskar', age: 21, gender: 'male' }
*/

// function overloading
// Function overloading allows you to define multiple
// function signatures for a single function — enabling
// it to handle different types or argument counts with
// type safety

/*
function greet(a: string): void;
function greet(a: string, b: number): void;

function greet(a: string, b?: number) {
  console.log("Hello!", a);
  if (typeof b === "number") console.log("- signed in as USER :", b);
  else console.log("- signed in as GUEST");
}

greet("Sanskar");
greet("Sanskar", 12);
*/

// Generics
// we can tell how to use a function argument
/*
function log<T>(val: T) {
  // <T> represents template classes
  console.log(val);
}

interface Cred<T> {
  name: string;
  age: number;
  key: T;
}

function showCred<T>(obj: Cred<T>) {
  log(obj.name);
  log(obj.age);
  log(obj.key);
}

// Here you do not have to explicitly define type
// typescript can infer types by itself (both will work)
showCred({ name: "Sanskar", age: 21, key: "sdxh213bi4uy29de8yqgdajs" });
showCred<number>({ name: "Sanskar", age: 21, key: 987654321 });

// Default Generic Type
function getData<T = string>(value: T): T {
  return value;
}

// Generic Constraints (extends)
function printLength<T extends { length: number }>(val: T): void {
  console.log(val.length);
}

printLength("hello");         
printLength([1, 2, 3]);       
printLength({ length: 10 });  

// Generic Class
class Box<T> {
  content: T;

  constructor(value: T) {
    this.content = value;
  }
}

const stringBox = new Box<string>("Hello");
const numberBox = new Box<number>(123);

function fn<T>(a:T, b:T):T{
    // return a
    
    // return "hey" as T
    return <T>"hey" // "hey" is string literal
    // Type assertion
}

fn<string>("a","b");
*/

// Type Assertion and Type casting
/*
// It doesn't change the runtime behavior, but helps TS 
// treat the value as a specific type

// Type Assertion - Tells TS to treat as type
let a:any = 12;
(a as number).toString
(<number>a).toString

let someValue: any = "Hello";
let strLength: number = (<string>someValue).length;

// Type Conversion - Actually converts value
let b = Number("12")
console.log(typeof a)

// non-null assertion operator
// its guaranteed that the variable will not be null or undefined
let x:string | null | undefined = "hey"
console.log(typeof x!)
*/

// Type guards -> Type Narrowing
// Done using typeof and instance of
/*
class HeaterRemote {
  switchHeaterOn() {
    console.log("Heater On");
  }
}

class AcRemote {
  switchAcOn() {
    console.log("AC On");
  }
}

const heater = new HeaterRemote();
const ac = new AcRemote();

function switchOn(device: HeaterRemote | AcRemote) {
  if(device instanceof HeaterRemote)
    device.switchHeaterOn();
  if(device instanceof AcRemote)
    device.switchAcOn()
}

switchOn(ac);
switchOn(heater);
*/