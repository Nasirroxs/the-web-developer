//literal way
let student = {
    name: "Nasir",
    age: "25",

}

//dot notation
//objectName.keyName
console.log(student.name);

//Bracket notation
//objectName["keyName"]
console.log(student["age"]);

//new Object() //empty Object
const user = new Object()
user.name = "Nasir";
user.age = 25;
user.id = 17051905;
user.address = "Chenai";
console.log(user)


//constructor function
function usern(userName, password){
    this.userName = userName;
    this.password = password;
    this.login = function() {
        console.log("User logged in sucessfully " + this.userName)
    };
}

const user1 = new usern("Nasir", 17051905)
user1.login()


let user = {
    personal: {
        name: "Nasir",
        
    }
}