// =================================================================================
// ---------------------------|project final JS|------------------------------------
// =================================================================================
// ### First Project JavaScript:

// ## 1 - Instructions:
// - Create a folder named: first_project_js_firstName_lastName
// - Create a repository with the same name as the folder
// - Adhere to the folder structure
// - Individual work
// - Minimum of 10 commits
// - Deadline: One day
// - Use of object classes, arrays, functions, prompts, etc.
     
// ## 2 - Project Objective:
// - Create a JavaScript program that simulates logging into a bank account using only the console to interact with the user.

// ## 3 - Instructions:
// - Account Creation and Management:
//     + Allow the user, via prompts, to choose between signing up, logging in, or changing the password.
//     + If the user only writes "exit," they exit the current process, and the choice question is asked again.
//         * If the user chooses to sign up, here are the details they must enter:
//             # Name (Full):
//             - Check for leading or trailing spaces.
//             - The first letter should be capitalized.
//             - After each space, the first letter should remain capitalized.
//             - Check that all other characters are in lowercase.
//             - Do not save the Name if it has less than 5 characters (excluding spaces).
//             - Do not save the Name if it contains numbers, "@", or similar special characters.

//             # Email:
//             - Check for leading or trailing spaces.
//             - Convert all letters to lowercase.
//             - Do not save the Email if it has spaces in the middle.
//             - Do not save the Email if it has fewer than 10 characters (excluding spaces).
//             - Do not save the Email if it does not contain exactly one "@" symbol.
//             - Ensure the email is unique.

//             # Age:
//             - Check for leading, trailing, or middle spaces.
//             - Verify that only digits are entered.
//             - Do not save the Age if it has 0 characters, or if it has 3 characters or more.

//             # Password:
//             - Check for leading or trailing spaces.
//             - Do not save the Password if it has spaces in the middle.
//             - Require at least one special character from the set: ["@", "#", "-", "+", "*", "/"].
//             - Require at least 7 characters to confirm the password.

//             # Password_confirmed:
//             - The user must re-enter their exact password; otherwise, they are blocked.

//         * If the user chooses to log in, here are the details they must enter:
//             # Email:
//             - Check if the email exists in our Database.
            
//             # Password:
//             - Check if the entered password is associated with the previously entered email.

//         * If the user chooses to change the password:
//             - They must enter their existing Email in the Database.

//         * After the user logs in, display the amount they have in their bank (user's choice) and offer them services:
//             # Logout:
//             - If the user chooses this option, they are logged out and offered the option, as at the beginning, to sign up, log in, or change the password.
            
//             # Withdraw Money:
//             - If the user chooses this option, they can withdraw an amount from their bank (not exceeding the available amount).
            
//             # Deposit Money:
//             - If the user chooses this option, they can deposit the desired amount (not exceeding 1000 dirhams).
            
//             # Take a Loan:
//             - If the user chooses this option, they can take a loan up to 20% of what they already have.
//             - They receive an additional 20%, but lose 10% with each login until reaching the amount of their loan.
            
//             # Invest:
//             - If the user chooses this option, they can invest any amount in the bank.
//             - Upon the next login, they will receive 20% of their investment each time until reaching 120% (earning 20% on each investment).
            
//             # History:
//             - Ability to view the entire transaction history.


let stock = []
let corect = true
function isValidName(fullname) {
  const format = /^[A-Z][a-z]*( [A-Z][a-z]*)*$/;
  const letters = fullname.replace(/ /g, "").length;
  return format.test(fullname) && letters >= 5;
}
function isValidEmail(email) {
  const format = /^[^@\s]+@[^@\s]+$/;
  const exists = stock.some(user => user.email === email);
  return format.test(email) && email.length >= 10 && !exists;
}
function isValidAge(age) {
  const n = Number(age);
  return Number.isInteger(n) && n > 0 && n < 100;
}
function isValidPassword(password) {
    const noSpaces = !password.includes(" ");
    const hasSpecial = /[@#\-+*\/]/.test(password);
    return noSpaces && hasSpecial && password.length >= 7;
}
while (corect) {
    let chois = prompt("entre you chois \n 1- sign up \n 2- log in \n 3- change password");
            
    if (chois == 1) {
        
        while(true){
            let fullname, age, email, password
            while (true) {
            fullname = prompt("entre your Full Name: \n ")
            if (fullname !== null && isValidName(fullname)) {
            alert("your name: " + fullname)
            break
            } else {
            alert("Fullname is note cerrect")
            }
            }
            // ===============================================
            while (true) {
                age = prompt("entre your Age: \n- between 1 and 99.")
            if (age !== null && isValidAge(age)) {
            alert("your Age: " + age)
            break
            } else {
            alert("Age is note cerrect")
            }
            }
            // ===============================================
            while (true) {
            email = prompt("entre your Email: \n- no spaces in the middle.\n- exactly one (@) symbol.\n- the email is unique.")
            if (email !== null && isValidEmail(email)) {
            alert("your Email: " + email)
            break
            } else {
            alert("Email is note cerrect")
            }
            }
            // ===============================================
            while (true) {
                password = prompt("entre your Password: ")
            if (password !== null && isValidPassword(password)) {
            alert("your Password: " + password)
            break
            } else {
            alert("Password is note cis note cerrect");
            }
            }
            // ===============================================
            while (true) {
                let passwordCon = prompt("entre your Password: ")
            if (passwordCon == password && isValidPassword(password)) {
            alert("your Password: " + passwordCon)
            break
            } else {
            alert("Password confirmed is note cerrect");
            }
            }
            stock.push({
            fullname: fullname,
            age: Number(age),
            email: email,
            password: password
            })
            console.table(stock)
            break
        } 
        
    } else if (chois == 2) {
        while (true) {
            let email = prompt("entre your Email: ")
            let password = prompt("entre your Password: ")
            let user = stock.find(u => u.email === email && u.password === password)
            if (user) {
            alert("Welcome " + user.fullname)
            break
            } else {
            alert("Email or Password is not correct")
            }
        }
        while (true) {
            let money = 5000
            let chois1 = prompt("entre you chois \n 1- Withdraw Money: \n 2- Deposit Money: \n 3- Take a Loan: \n 4- Invest:");
            if (chois1 ==1) {
                while (true) {
                    let withdr = prompt("Enter the amount you wish to withdr ")
                if ( withdr<= 5000 && withdr>= 100){
                    money = money - withdr
                    alert("your total money is " + money)
                    break
                }else{
                    alert("the amount you can withdr is between 100dh to 5000dh")
                }
                }
            }else if (chois1 ==2) {
                while (true) {
                    let deposit = prompt("Enter the amount you wish to Deposit: ")
                if ( deposit>= 100){
                    money = money + deposit
                    alert("your total money is " + money)
                    break
                }else{
                    alert("your have to antre over then 100dh ")
                }
                }
            }
        }
    }
    

//         let email    = prompt("entre your Email: ")
//         let age      = prompt("entre your Age: ")
//         let password = prompt("entre your Password: ")
//         let pass_com = prompt("Confirme your Password: ")
//     break
}

// const names = [];

// function isValidName(fullName) {
//   // spaces, majuscules o minuscules, bla numbers o symbols
//   const format = /^[A-Z][a-z]*( [A-Z][a-z]*)*$/;

//   // 3adad l7orouf bla spaces
//   const letters = fullName.replace(/ /g, "").length;

//   return format.test(fullName) && letters >= 5;
// }

// const fullName = prompt("Dakhel fullname:");

// if (fullName !== null && isValidName(fullName)) {
//   names.push(fullName);
//   alert("T-sajjel: " + fullName);
// } else {
//   alert("Fullname ghalet");
// }