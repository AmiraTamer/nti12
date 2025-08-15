// function showArray(){
  
// var original_arr = [10,20,30,40,50];
// console.log( "original array : [" + original_arr+" ] ");

// original_arr.push(60);
// console.log("After push (60) : "+ original_arr);


// original_arr.pop();
// console.log("After pop () : "+ original_arr +"(removed 60)");

// original_arr.map((a)=>a*2);
// console.log("Doubeled Values : [" + original_arr+"]");

//  var sum=0;
// for(let i=0 ; i<original_arr.length ; i++){
//     sum=sum+original_arr[i];
// }
// console.log("Sum of Numbers = " + sum);


//  var sum=0;
//  var avg=0;
// for(let i=0 ; i<original_arr.length ; i++){
//     sum=sum+original_arr[i];
//     avg=sum/original_arr.length;
// }
// console.log("avg of Numbers = " +avg);
// }



  function showArray(){
   
            let output = "";

            var original_arr = [10, 20, 30, 40, 50];
            output += "Original array: [" + original_arr + "]\n\n\n\n";

            original_arr.push(60);
            output += "After push (60): [" + original_arr + "]\n\n";

            original_arr.pop();
            output += "After pop(): [" + original_arr + "] (removed 60)\n\n\n\n";

            let doubled = original_arr.map(a => a * 2);
            output += "Doubled values: [" + doubled + "]\n\n";

            var sum = 0;
            for (let i = 0; i < original_arr.length; i++) {
                sum += original_arr[i];
            }
            output += "Sum of numbers = " + sum + "\n\n";

            var avg = sum / original_arr.length;
            output += "Average = " + avg;

            alert(output);
        }



// var original_str="The Quick brown fox jumps over the lazy dogs. Javascript is Awesome !";
  

// console.log("UpperCase : "+original_str.toUpperCase());

// console.log("LowerCase : "+original_str.toLowerCase());

// console.log("index of fox : "+original_str.indexOf("f"));

// console.log(" includes : Javascript ? "+original_str.toLowerCase().includes("javascript"));

// console.log("Substring (4,19)"+original_str.substring(4,19));

// console.log("Split by spaces : "+original_str.split(" "));
// console.log(" includes : Javascript ? "+original_str.toLowerCase().replace("fox","cat"));

        function showString() {
            let original_str = "The Quick brown fox jumps over the lazy dogs. Javascript is Awesome !";
            let output = "";
              output += "Original String: [" + original_str + "]\n\n\n\n";
            output += "UpperCase: " + original_str.toUpperCase() + "\n\n";
            output += "LowerCase: " + original_str.toLowerCase() + "\n\n\n";
            output += "Index of 'fox': " + original_str.indexOf("fox") + "\n\n";
            output += "Includes 'javascript'? " + original_str.toLowerCase().includes("javascript") + "\n\n\n";
            output += "Substring (4, 19): " + original_str.substring(4, 19) + "\n\n";
            output += "Split by spaces: " + original_str.split(" ").join(" | ") + "\n\n";
            output += "Replace 'fox' with 'cat': " + original_str.replace("fox", "cat") + "\n";

            alert(output);
        }



         function showObject() {
            let person = {
                name: "Alice",
                age: 20,
                address: {
                    street: "123 main",
                    city: "cairo"
                },
                hobbies: ["reading", "cooking"]
            };

          
            // عرض name و age
            let output = "Original Object:\n" + JSON.stringify(person, null, 2) + "\n\n\n";
             output += "Name: " + person.name + "\n";
            output += "Age: " + person.age + "\n\n";

            // نعمل نسخة معدلة من الـ object
            let newPerson = { ...person }; // نسخ الشخص
            newPerson.address = "....."; // تغيير العنوان
            delete newPerson.hobbies;      // حذف الهوايات

            // عرض الشكل الجديد للأوبجكت
            output += "Modified Object:\n" + JSON.stringify(newPerson, null, 2);

            alert(output);
        }




        //card4
        // تعريف الدوال
        function square(x) {
            return x * x;
        }

        function cube(x) {
            return x * x * x;
        }

        function double(x) {
            return x * 2;
        }

        function applyOperation(num, operation) {
            return operation(num);
        }

        function showOperations() {
            let output = "---FUNCTION OPERATIONS---\n\n";
            output += "square (5): " + square(5) + "\n";
            output += "cube(3): " + cube(3) + "\n";
            output += "double(8): " + double(8) + "\n";
            output += "applyOperation(4, square): " + applyOperation(4, square) + "\n\n";

            // Counter loop
            output += "Counter: ";
            for (let i = 1; i <= 3; i++) {
                output += i;
                if (i < 3) output += ", ";
            }

            alert(output);

        }

        //card5
  function showData() {
      const products = [
        { name: "Laptop", price: 1200.99, category: "Electronics", quantity: 10 },
        { name: "Smartphone", price: 899.50, category: "Electronics", quantity: 15 },
        { name: "Headphones", price: 199.99, category: "Electronics", quantity: 25 },
        { name: "Desk Chair", price: 250.00, category: "Furniture", quantity: 5 },
        { name: "Coffee Mug", price: 9.99, category: "Kitchen", quantity: 30 }
      ];

      // الحسابات
      const totalProducts = products.length;
      const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
      const avgPrice = products.reduce((sum, p) => sum + p.price, 0) / totalProducts;

      // ترتيب حسب الكاتيجوري
      const categoryMap = {};
      products.forEach(p => {
        if (!categoryMap[p.category]) {
          categoryMap[p.category] = [];
        }
        categoryMap[p.category].push(p.name);
      });

      // المهارات
      const skills1 = ["JavaScript", "Python", "SQL", "Recruitment", "Training"];
      const skills2 = ["Java", "C++", "Cloud", "SEO", "Content", "Social", "JavaScript", "Python", "SQL"];

      const allSkills = [...skills1, ...skills2];
      const uniqueSkills = [...new Set(allSkills)];

      // التنسيق
      let output = "---DATA PROCESSING---\n\n";
      output += `Total products: ${totalProducts}\n\n`;
      output += `Total inventory value: $${totalValue.toFixed(2)}\n\n`;
      output += `Average price: $${avgPrice.toFixed(2)}\n\n`;

      output += `Products by category:\n\n{\n`;
      for (let category in categoryMap) {
        output += `"${category}": [\n\n`;
        categoryMap[category].forEach(name => {
          output += `"${name}",\n\n`;
        });
        output += "]\n";
      }
      output += "}\n";

      output += `All skills: ${allSkills.join(", ")}\n\n`;
      output += `Unique skills: ${uniqueSkills.join(", ")}`;

      alert(output.trim());
    }
        
    function showSearch() {
      const products = [
        { name: "Laptop", category: "Electronics", price: 999.99 },
        { name: "Smartphone", category: "Electronics", price: 699.99 },
        { name: "Headphones", category: "Electronics", price: 149.99 },
        { name: "Desk Chair", category: "Furniture", price: 199.99 },
        { name: "Coffee Mug", category: "Kitchen", price: 9.99 }
      ];

      const employees = [
        { name: "John Doe", dept: "IT", skills: ["JavaScript", "Python", "SQL"] },
        { name: "Jane Smith", dept: "HR", skills: ["Recruitment", "Training"] },
        { name: "Mike Johnson", dept: "IT", skills: ["Java", "C++", "Cloud"] },
        { name: "Sarah Williams", dept: "Marketing", skills: ["SEO", "Content", "Social"] }
      ];

      let keyword = prompt("Enter a search term:").toLowerCase();
      if (!keyword) return;

      // فلترة المنتجات
      const matchedProducts = products.filter(p =>
        p.name.toLowerCase().includes(keyword) ||
        p.category.toLowerCase().includes(keyword)
      );

      // فلترة الموظفين
      const matchedEmployees = employees.filter(e =>
        e.name.toLowerCase().includes(keyword) ||
        e.dept.toLowerCase().includes(keyword) ||
        e.skills.some(skill => skill.toLowerCase().includes(keyword))
      );

      // تجهيز النص النهائي
      let output = `---SEARCH RESULTS FOR "${keyword}" ---\n\n`;

      output += `Products (${matchedProducts.length}):\n\n`;
      matchedProducts.forEach(p => {
        output += `- ${p.name} (${p.category}): $${p.price.toFixed(2)}\n`;
      });

      output += `\nEmployees (${matchedEmployees.length}):\n\n`;
      matchedEmployees.forEach(e => {
        output += `- ${e.name} (${e.dept}): ${e.skills.join(", ")}\n`;
      });

      alert(output.trim());
    }


     function showSort(){
      const products = [
        { name: "Laptop", price: 999.99 },
        { name: "Smartphone", price: 699.99 },
        { name: "Headphones", price: 149.99 },
        { name: "Desk Chair", price: 199.99 },
        { name: "Coffee Mug", price: 9.99 }
      ];

      const employees = [
        { name: "John Doe", salary: 75000 },
        { name: "Jane Smith", salary: 65000 },
        { name: "Mike Johnson", salary: 80000 },
        { name: "Sarah Williams", salary: 70000 }
      ];

      // 1. فرز المنتجات بالسعر من الأعلى للأقل
      const sortedProducts = [...products].sort((a, b) => b.price - a.price);

      // 2. فرز الموظفين حسب الاسم
      const employeesByName = [...employees].sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      // 3. فرز الموظفين حسب الراتب، ثم الاسم لو فيه تساوي
      const employeesBySalary = [...employees].sort((a, b) => {
        if (b.salary !== a.salary) return b.salary - a.salary;
        return a.name.localeCompare(b.name);
      });

      // إعداد النتيجة النهائية
      let output = `--SORT OPERATIONS ---\n\n`;

      output += `Products by price (high to low):\n\n`;
      sortedProducts.forEach(p => {
        output += `- ${p.name}: $${p.price.toFixed(2)}\n`;
      });

      output += `\nEmployees by name:\n\n`;
      employeesByName.forEach(e => {
        output += `- ${e.name}\n`;
      });

      output += `\nEmployees by salary (high to low) then name:\n\n`;
      employeesBySalary.forEach(e => {
        output += `- ${e.name}: $${e.salary}\n`;
      });

      alert(output.trim());
    }


        function filterData() {
      const products = [
        { name: "Laptop", price: 999.99, category: "Electronics", stock: 10 },
        { name: "Smartphone", price: 699.99, category: "Electronics", stock: 30 },
        { name: "Headphones", price: 149.99, category: "Electronics", stock: 50 },
        { name: "Desk Chair", price: 199.99, category: "Furniture", stock: 15 },
        { name: "Coffee Mug", price: 9.99, category: "Kitchen", stock: 100 }
      ];

      const employees = [
        { name: "John Doe", department: "IT", skills: ["JavaScript", "Python", "SQL"] },
        { name: "Jane Smith", department: "HR", skills: ["Recruitment", "Training"] },
        { name: "Mike Johnson", department: "IT", skills: ["Java", "C++", "Cloud"] },
        { name: "Sarah Williams", department: "Marketing", skills: ["SEO", "Content", "Social"] }
      ];

      // 1. Products between $100 and $500
      const filteredProducts = products.filter(p => p.price >= 100 && p.price <= 500);

      // 2. IT Department Employees
      const itEmployees = employees.filter(e => e.department === "IT");

      // 3. High stock electronics (stock > 20)
      const highStockElectronics = products.filter(p => p.category === "Electronics" && p.stock > 20);

      let output = `---FILTER OPERATIONS --\n\n`;

      output += `Products between $100 and $500:\n\n`;
      filteredProducts.forEach(p => {
        output += `- ${p.name}: $${p.price.toFixed(2)}\n`;
      });

      output += `\nIT Department Employees:\n\n`;
      itEmployees.forEach(e => {
        output += `- ${e.name}: ${e.skills.join(", ")}\n`;
      });

      output += `\nHigh stock electronics (stock > 20):\n\n`;
      highStockElectronics.forEach(p => {
        output += `- ${p.name}: ${p.stock} in stock\n`;
      });

      alert(output.trim());
    }


    function showMath(){
        var num1=Number( prompt("Enter the first number :" ));
         var num2=Number( prompt("Enter the second number :" ));

         let output= "---MATH OPERATIONS---";
         output += num1 + " + " +num2 +" = "+ (num1+num2)+"\n";
         output += num1 + " - " +num2 +" = "+ (num1-num2)+"\n";
         output += num1 + " * " +num2 +" = "+ (num1*num2)+"\n";
         output += num1 + " / " +num2 +" = "+ (num1/num2)+"\n";
         output += num1 + " ^ " +num2 +" = "+ (num1**num2)+"\n";
         output += "square root of "+num1+" = "+   Math.sqrt(num1)+"\n";
         // توليد رقم عشوائي بين num1 و num2
    let min = Math.min(num1, num2);
    let max = Math.max(num1, num2);
    let random = Math.floor(Math.random() * (max - min + 1)) + min;

    output += "Random num between " + num1 + " and " + num2 + " = " + random;

    alert(output);

    }


    //   let output = "---FUNCTION OPERATIONS---\n\n";
            // output += "square (5): " + square(5) + "\n";
            // output += "cube(3): " + cube(3) + "\n";
            // output += "double(8): " + double(8) + "\n";
            // output += "applyOperation(4, square): " + applyOperation(4, square) + "\n\n";

            // // Counter loop
            // output += "Counter: ";
            // for (let i = 1; i <= 3; i++) {
            //     output += i;
            //     if (i < 3) output += ", ";
            // }

            // alert(output);


     function showDateInfo() {
    let now = new Date();

    let output = "---DATE OPERATIONS ---\n\n";

    // التاريخ والوقت الحالي
    output += "Current date/time: " + now.toString() + "\n\n";

    // تنسيق التاريخ
    let formatted = (now.getMonth() + 1) + "/" + now.getDate() + "/" + now.getFullYear();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? "PM" : "AM";
    let formattedTime = ((hours % 12) || 12) + ":" + String(minutes).padStart(2, '0') + ":" + String(seconds).padStart(2, '0') + " " + ampm;

    output += "Formatted: " + formatted + " " + formattedTime + "\n\n";

    // كريسماس
    let christmas = new Date(now.getFullYear(), 11, 25); // ديسمبر = 11
    output += "Christmas this year: " + christmas.toDateString() + "\n\n";

    // عدد الأيام حتى الكريسماس
    let diff = Math.ceil((christmas - now) / (1000 * 60 * 60 * 24));
    output += "Days until Christmas: " + diff + "\n\n";

    // المكونات
    output += "Date components:\n\n";
    output += "- Year: " + now.getFullYear() + "\n";
    output += "- Month: " + (now.getMonth() + 1) + "\n";
    output += "- Day: " + now.getDate() + "\n\n";
    output += "Hours: " + now.getHours() + "\n";
    output += "Minutes: " + now.getMinutes();

    alert(output);
}

function showAdvancedFunctions() {
    // Factorial
    function factorial(n) {
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    // Fibonacci
    function fibonacci(n) {
        let a = 0, b = 1;
        for (let i = 2; i <= n; i++) {
            let temp = a + b;
            a = b;
            b = temp;
        }
        return n === 0 ? 0 : b;
    }

    // Currying function
    function multiply(a) {
        return function (b) {
            return a * b;
        };
    }

    // Doubling function
    function double(x) {
        return x * 2;
    }

    let output = "---ADVANCED FUNCTIONS ---\n\n";
    output += "Factorial of 5: " + factorial(5) + "\n\n";
    output += "Fibonacci(10): " + fibonacci(10) + "\n\n";
    output += "Currying: multiply(2)(5) = " + multiply(2)(5) + "\n\n";
    output += "Double 7: " + double(7);

    alert(output);
}

// function {
// alert("Do You Want to Exit the app");
// alert("thank You for using js applications");

// }

 function showExit() {
            let confirmClose = confirm("Do You Want to Exit the app ? ");

            if (confirmClose) {
                alert("thank You for using js applications ");
            }
        }