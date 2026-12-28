// =================================================================================
// ---------------------------|project final JS|------------------------------------
// =================================================================================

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
              }else if (chois1 == 3) {
                while (true) {
                    let loan = money* 0.2
                if (loan){
                   let lose = money * 0.1
                   money = money - lose
                }
                }
              }else if (chois1 == 4) {
                while (true) {
                    let invest = money
                    let receive = invest * 0.2
                if (money <= invest*1.2){
                   money = invest + receive
                }
                }
            }
        }
    } else if (chois == 3){
            let email = prompt("entre your Email: ")
            let user = stock.find(u => u.email === email)
            if (user) {
            alert("Welcome " + user.fullname)
            let password = prompt("entre your new password")
            break
            } else {
            alert("Email or Password is not correct")
            }
            
            
    }   
}
