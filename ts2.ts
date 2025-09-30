// Classes and Object
/*
class rectangle {
  h = 0;
  b = 0;
  area = 0;
  parameter = 0;

  // a constructor is a special method inside a class that
  // runs automatically when a new instance of the class is created.

  constructor(h: number, b: number) {
    // This keyword : it refers to the current instance of
    // a class or context in which a function is executed.

    this.h = h;
    this.b = b;
    this.area = h * b;
    this.parameter = 2 * (h + b);

    // Arrow function - Lexical this (inherits from parent)
    //                - Use in callbacks to preserve this
  }
}

let r1 = new rectangle(10, 20);
console.log(r1);
 */

// Access Modifiers
/**
    public: accessible everywhere (default)
    private: only inside the class
    protected: inside class and its subclasses
    readonly: can't be changed after assignment

class A {
  public name = "Sanskar";
  public readonly DOB: string = "31/12/2003";
  private secret = "hidden";
  protected role = "admin";
  public contact: string | null = null;

  constructor(num?: string) {
    if (num) {
      this.contact = num;
      console.log(num);
    }
  }
}

const a = new A();
a.name = "some other name"; // Allowed (pubic)
console.log(a.name); // ✅

class B extends A {
  constructor(num: string) {
    // super() - Calls the base class constructor
    // if subclass constructor is explicitly defined ,
    // super keyword has to be used in it

    super(num);
  }

  showRole() {
    console.log(this.role);

    this.role = "superadmin"; //  Allowed (protected)
    // console.log(this.secret); //  Not Allowed (private)

    // this.DOB = "12/12/2005" // Not Allowed
    // Cannot assign to DOB because it is a read-only property.
  }
}

const b = new B("9340630009");
// b.role = "guest" // Not Allowed (protected)


// Parameter Properties
class X{
    // is equal to 
    
    // public num;
    // constructor(num:number){
    //     this.num = num;
    // }
    
    // constructor(public num:number){}
}
 */

// Getter and Setter
// get and set properties in class
/*
class User {
  public _name;
  public _age;

  constructor(_name: string, _age: number) {
    this._name = _name;
    this._age = _age;
  }

  get name() {
    return this._name;
  }

  set name(_name: string) {
    this._name = _name;
  }
}

let u1 = new User("sanskar", 21);
console.log(u1.name);
u1.name = "vidhi";
// can be used like properties rather than methods
*/

// Static Keyword
/*
// the static keyword is used to define members (properties or methods)
// of a class that belong to the class itself, rather than
// to any specific instance of the class. You can directly
// access static members using the class name

class Dog {
  static bark = "Barking...";
}

console.log(Dog.bark);
*/

// Abstract class
/*
// An abstract class is a class that cannot be instantiated 
// directly. It’s used as a base class and is meant to be 
// extended by other classes.

// Feature	Description
// abstract class - Cannot be instantiated directly
// abstract method - Must be implemented by subclasses
// Share code between subclasses

abstract class Payment {
  protected sender_acc_no = "";
  protected reciever_acc_no = "";
  protected amount = 0;

  constructor(sender_acc_no: string, reciever_acc_no: string, amount: number) {
    this.sender_acc_no = sender_acc_no;
    this.reciever_acc_no = reciever_acc_no;
    this.amount = amount;
  }

  abstract transaction(): boolean;
}

class Paytm extends Payment {
  transaction(): boolean {
    console.log(
      `"${this.amount}" transfered from "${this.sender_acc_no}" to "${this.reciever_acc_no}"`
    );
    return true;
  }
}

let p1 = new Paytm("123", "456", 5000);
p1.transaction();
*/