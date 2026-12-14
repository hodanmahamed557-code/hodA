// Q1

const student = {
  name: "Ali",
  age: 20,
  major: "CA",
  grade: "A"
};

console.log(student);

// Q2

const car = {
  brand: "Toyota",
  model: "Corolla",
  color: "Burgundy",
  year: 2023
};

console.log(car.brand);
console.log(car.model);

// Q3

const book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  pages: 180,
  genre: "Fiction"
};

console.log(book["title"]);
console.log(book["author"]);

// Q4

const std= {
  name: "Hibo",
  age: 25,
  major: "CS",
  grade: "B"
};

student.age = 21;
student.grade = "A";

console.log(std);

// Q5

const customer = {
  name: "Hodan",
  phone: "0612808067",
  city: "Mogadishu"
};

customer["city"] = "Hargeisa";

console.log(customer);

// Q6

const stdent = {
  name: "Amina",
  major: "Data Science"
};

stdent.nationality = "Somali";
stdent["phoneNumber"] = "0615555555";

console.log(stdent);

// Q7

const studen = {
  name: "Ahmed",
  age: 22,
  major: "IT",
  greet: function () {
    console.log("Hello, my name is " + this.name);
  }
};

studen.greet();

// Q8

const bankAccount = {
  holderName: "Mohamed",
  balance: 2500,
  showBalance: function () {
    console.log(this.holderName + " has a balance of $" + this.balance);
  }
};

bankAccount.showBalance();

// Q9

const product = {
  name: "Laptop",
  price: 750,
  quantity: 10,
  calculateTotal: function () {
    return this.price * this.quantity;
  }
};

console.log(product.calculateTotal());

// Q10

const employee = {
  name: "Fatima",
  position: "Developer",
  department: "IT",
  salary: 900
};

for (let key in employee) {
  console.log(key + ": " + employee[key]);
}

// Q11

const st = {
  name: "Hassan",
  age: 21,
  major: "Computer Science",
  grade: "A"
};

console.log(Object.keys(st));

// Q12

const stud = {
  name: "Maryan",
  age: 20,
  major: "Data Science",
  grade: "B"
};

console.log(Object.values(stud));

// Q13

const prduct = {
  name: "Phone",
  price: 350,
  category: "Electronics",
  stock: 20
};

for (let [key, value] of Object.entries(product)) {
  console.log(key + ": " + value);
}


// Q14

const studnt = {
  name: "haboon",
  age: 21,
  major: "Computer Science",
  courses: ["JavaScript", "Python", "SQL"]
};

console.log(studnt.name);
console.log(studnt.courses);


// Q15

const emplyee = {
  name: "Hani",
  position: "Data Analyst",
  skills: ["Python", "SQL", "Excel", "Power BI"]
};

console.log(emplyee.name);
console.log(emplyee.skills);

// Q16

const restaurant = {
  name: "Hodman Restaurant",
  location: "Mogadishu",
  menu: ["Rice", "Pasta", "Chicken", "Fish"]
};

console.log(restaurant.name);
console.log(restaurant.menu[0]);
console.log(restaurant.menu[restaurant.menu.length - 1]);

// Q17

const arday = {
  name: "Amina",
  courses: ["Statistics", "Python", "Machine Learning", "Database"]
};

arday.courses.push("NLP");
arday.courses[3] = "SQL";

console.log(arday);

// // Q18

 student9 = {
    name: "Abdullahi",
    address: {
        city: "Mogadishu",
        district: "Hodan",
        street: "Makaar"
    }
};
console.log(student9.name);
console.log(student9.address.city);

// Q19

 customer2 = {
    name: "Khadra",
    account: {
        accountNumber: "ACC5001",
        accountType: "Savings",
        balance: 3200
    }
};
console.log(customer2.name);
console.log(customer2.account.balance);

// Q20

 employee3 = {
    name: "Hassan",
    position: "IT Manager",
    contact: {
        phone: "0611122334",
        email: "hassan@company.com"
    }
};
employee3.contact.phone = "0619590448";
console.log(employee3.contact);

// Q21

 student10 = {
    name: "Mohamed",
    studentId: "S001",
    courses: ["JavaScript", "Database", "Networking"],
    address: {
        city: "Mogadishu",
        district: "Wadajir"
    }
};
console.log(student10.name);
console.log(student10.courses[1]);
console.log(student10.address.city);

// Q22

 product3 = {
    name: "Laptop",
    price: 900,
    features: ["8GB RAM", "256GB SSD", "Core i5"],
    supplier: {
        name: "SomTech",
        country: "Somalia"
    }
};
console.log(product3.name);
console.log(product3.features);
console.log(product3.supplier.name);

// Q23

function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
}
 studentN = new Student("Ali", 20, "Computer Science");
 studentM = new Student("Amina", 22, "Data Science");
console.log(studentN);
console.log(studentM);

// Q24

class Car {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }
    showInfo() {
        console.log(this.brand);
        console.log(this.year);
    }
}
 car1 = new Car("Toyota", 2022);
 car2 = new Car("BMW", 2024);
car1.showInfo();
car2.showInfo();

// Q25
 jsonData = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';
 studentX = JSON.parse(jsonData);
console.log(studentX.name);
console.log(studentX.courses);
studentX.university = "Jamhuriya University";
 updatedData = JSON.stringify(studentX);
console.log(updatedData);
