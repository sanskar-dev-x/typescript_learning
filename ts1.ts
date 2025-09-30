// Basic types in typescript
// pritmitive type(number , string , boolean , etc)

// Array
/**
    // type - let a: (string | number)[] - TS infers the type if not 
    // explicitly define type
    let a = [1,2,3,4,"sanskar"]
 */

// Tuple
/*
    // an array with a fixed number of elements, where each 
    // element can have a specific, known type at a specific position.

    let myTuple: [string, number, boolean] = ["Hello", 123, true];
*/

// Enums
/*
    enum userRoles {
    "ADMIN" = "admin",
    "SUPER_ADMIN" = "superadmin",
    "GUEST" = "guest",
    }

    console.log(userRoles.ADMIN);
 */


// Any, Unknown, Void, Null, Undefined, Never
/*
    // type - any
    let a;
    
    // type - unknown
    // you have to check type before using
    let a: unknown;

    // type - void
    // when function does not return anything
    function fn ():void {
        return;
    }
    
    // type - null
    let a: null;

    // type - undefined
    let a: undefined

    // type - never
    // when a function takes control and never returns it
    function fn ():never {
        while(true) {}
    }

    fn();

    // Literal Types
    // Enforces strict values.
    let direction: "left" | "right" | "up" | "down";
    direction = "left"; // ✅
    direction = "backward"; // ❌

*/

// Primitive and Reference -

/*
Reference :
() {} [] - 
    // Any variable with these brackets is a reference type
    // Any changes made in to the copy of these variables change the original variable
    
    let a: number = 10;
    let b: number = a;
    
    console.log(a, b)
    b = 11;
    console.log(a, b)
    
    let a = [10,20,30,40];
    let b = a;
    
    // b hold reference to a 
    
    console.log(a, b)
    a.splice(1,1);
    console.log(a, b)
       
*/


// type inference
// when TS assigns type by itself
/*
    let a = 12;
*/

// type annotation
// when you explicitly tell TS what type the variable is of
/*
    let a:number = 12;
    function fn (a:string, b:number): void {}
*/

// Interface
/*
    // Used to create custom type
    interface User {
        // readonly → cannot be reassigned.

        readonly name: string,
        phone: number,
        gender?: string //optional
    } 
    
    function fn(obj:User): void{
        console.log(obj.name)
    }
 
    const obj = {
        name: "sanskar gour",
        phone: 9340620009
    }
 
    fn();
 
    // Interface Extends
    interface Admin extends User {
        ADMIN: boolean
    }
    
    // Interface Merging
    interface I {
        name: string
    }
    
    interface I {
        email: string
    }

    console.log(I.email)
    console.log(I.name)

*/

// Type
/**
    // they let you define custom types
    type value = string | number | null
    const T: value = 12;

    // Type: Cannot be merged - Error: Duplicate identifier
    type Person = {
        name: string;
    };
   
    type Person = {
        age: number;
    }; 

    // type Intersection
    // Type can extend other types or interfaces using intersection
    type Animal = {
        name: string;
    };

    type Dog = Animal & {
        breed: string;
    };

    // Use type when you're not just describing object shapes

    type MathOp = (a: number, b: number) => number;
    const add: MathOp = (x, y) => x + y;

*/

// Union - let a: number | null = 1;