//  input or btn ko acces karne key liye yeh use kiya gya hai
// const--> variable , document--> html ka pura page, .--> dot means html key ander ka function /property use karna, grtelementbyid--> id key base per  values ko lena.
 
const salaryInput = document.getElementById("salary-Input");
const expenseName = document.getElementById("Expense-Name");
const expenseAmount = document.getElementById("Expense-Amount");
const addBtn = document.getElementById("addbtn");
const errormsg = document.getElementById("errorMsg");
const totalSalary = document.getElementById("totalSalary");
const expenseList = document.getElementById("expenseList");
const totalExpense = document.getElementById("total-expense");
const remainingBalance = document.getElementById("remainingBalance");
const warningMsg = document.getElementById("warningMsg");
const updateSalaryBtn = document.getElementById("updateSalary");


//  addbtn--> add expense button, eventlisterner--> js ka function hai jo sunta hai(event suno),click->click event,function(){}-> click hone per kya kam akrna
   let totalExpenses =0;
   let isSalarySet =false;
   let salaryValue =0;
   let expenses=[];

// es  threshold function ka kam hai remaing balance ko check karna or warning dena.jbhi balance calculate hoga to yeh functio run ho
//esmey buget exced check hoga,low balance alter dega ager salary 10% se kam hui.

 function checkThreshold(balance) {
    if(balance<0){
        remainingBalance.style.color="red";
        warningMsg.textContent=" Budget Exceeded";
    }
    else if (balance < salaryValue * 0.1) {
        remainingBalance.style.color = "red";
        warningMsg.textContent = "⚠️ Low Balance Alert!";
    } else {    // ager balance 10% se zada ho to warning hat jayeggi
        remainingBalance.style.color = "black";
        warningMsg.textContent = "";
    }
}
addBtn.addEventListener("click",function(e){   //jb user add btn karega tb yeh funt run hoga.
    e.preventDefault();            //page refresh hone se rokega
               const salary= salaryInput.value;                      //input
            //     localstorage me save karega salary ko
               localStorage.setItem("salary", salary);     
               const expense = expenseName.value;
               const amount = expenseAmount.value;

   //    user cannot  fill negative values and cant leave it blank.

                if(salary==="" || expense.trim()=== "" || amount === ""){            //empty file check karega
                    errormsg.textContent = "Please fill all fields";
                    return;
                }
                if(amount <=0 ){
                    errormsg.textContent =" Expense must be greater than 0";
                    return;
                }

                errormsg.textContent ="";
                // salary set only once
                if(!isSalarySet){ 
                    salaryValue = Number(salary);

                    if(salaryValue<=0){
                        errormsg.textContent = "Salary must be greater than 0";
                        return;

                    }
                    isSalarySet=true;
                    totalSalary.textContent=`Total Salary: ₹${salaryValue}`;
                }
                // expenses ko array me store karega  ,localstorage me expense ko save karna.

                expenses.push({
                     name: expense, amount: Number(amount)
                    });

              localStorage.setItem("expenses", JSON.stringify(expenses));

    

                //   const li--> list banyega, appendchild--> li ko ul ke anadr add kar do.
                const li = document.createElement("li");

                    li.innerHTML = `${expense} - ₹${amount} <button class="delete-btn">Delete</button>`;

                    expenseList.appendChild(li);
                    const deleteBtn = li.querySelector(".delete-btn");           //delete btn access
                    deleteBtn.addEventListener("click", function () {          //do work after button clicked
                                  li.remove();

                             totalExpenses -= Number(amount);

                           totalExpense.textContent = `Total Expenses: ₹${totalExpenses}`;

                               const balance = salaryValue - totalExpenses;
                              remainingBalance.textContent = `Remaining Balance: ₹${balance}`;
                            //   ager salary 10% se zada kam ho toh
                              checkThreshold(balance);
                              const index = expenses.findIndex( (item) => item.name === expense && item.amount === Number(amount)
    );
                            expenses.splice(index, 1);
                           localStorage.setItem("expenses", JSON.stringify(expenses));
                           
                    

});
                            
                //  calculate remaining balances
                // totalexpenses=totalexpenses+Number(amount);

                totalExpenses +=Number(amount);
                // this shows th total expense after calculation.
                totalExpense.textContent= `Total Expenses: ₹${totalExpenses}`;
                const balance = salaryValue -totalExpenses;
                // this shows balance

                remainingBalance.textContent= `Remaining Balance: ₹${balance}`;
                checkThreshold(balance);
                

               console.log( "salary:",salary);
               localStorage.getItem("salary");
               console.log( "ExpenseName:" ,expense);
               console.log( "ExpenseAmount:" ,amount);

               //agla expense key like input khali kar dega or salary nhi liye kyuki user ko salary dubara na dalna pade or purani salary se calculate
               expenseName.value="";
               expenseAmount.value ="";
});
updateSalaryBtn.addEventListener("click", function () {

    const newSalary = Number(salaryInput.value);

    if (newSalary <= 0) {
        errormsg.textContent = "Salary must be greater than 0";
        return;
    }

    errormsg.textContent = "";

    salaryValue = newSalary;

    localStorage.setItem("salary", salaryValue);

    totalSalary.textContent = `Total Salary: ₹${salaryValue}`;

    const balance = salaryValue - totalExpenses;

    remainingBalance.textContent =
        `Remaining Balance: ₹${balance}`;

    checkThreshold(balance);
});

const savedSalary = localStorage.getItem("salary");

if (savedSalary) {
    salaryInput.value = savedSalary;
    salaryValue = Number(savedSalary);
    isSalarySet = true;

    totalSalary.textContent = `Total Salary: ₹${salaryValue}`;


}
// ager local me expense save hai to refresh karne key badh expenses list dekhega
const savedExpenses = JSON.parse(localStorage.getItem("expenses"));

if (savedExpenses) {
    expenses = savedExpenses;
    savedExpenses.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ₹${item.amount}`;
        expenseList.appendChild(li);
         totalExpenses += item.amount;
    });
        totalExpense.textContent = `Total Expenses: ₹${totalExpenses}`;
        

    const balance = salaryValue - totalExpenses;
    remainingBalance.textContent = `Remaining Balance: ₹${balance}`;
    checkThreshold(balance);

}