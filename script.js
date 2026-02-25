function showAlert(){
    alert("Appointment booking will be available soon!");
}

/* BMI CALCULATOR */
function calculateBMI(){

let height = document.getElementById("height").value / 100;
let weight = document.getElementById("weight").value;

let bmi = (weight / (height * height)).toFixed(2);

let result = "";

if(bmi < 18.5)
    result = "Underweight";
else if(bmi < 25)
    result = "Normal Weight ✅";
else if(bmi < 30)
    result = "Overweight";
else
    result = "Obese";

document.getElementById("bmiResult").innerHTML =
"Your BMI: " + bmi + " (" + result + ")";
}


/* MEDICINE REMINDER */
function saveReminder(){

let name = document.getElementById("medicineName").value;
let time = document.getElementById("medicineTime").value;

if(name === "" || time === ""){
    alert("Enter medicine and time");
    return;
}

let reminders = JSON.parse(localStorage.getItem("reminders")) || [];

reminders.push({name,time});

localStorage.setItem("reminders", JSON.stringify(reminders));

displayReminders();
}

/* DISPLAY REMINDERS */
function displayReminders(){

let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
let list = document.getElementById("reminderList");

list.innerHTML="";

reminders.forEach(r=>{
let li=document.createElement("li");
li.textContent = r.name + " - " + r.time;
list.appendChild(li);
});
}

displayReminders();


/* ALERT BUTTON */
function showAlert(){
alert("Appointment booking coming soon!");
}
