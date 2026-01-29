//Assignment 1: Date Creation & Extraction (Beginner)
//---------------------------------------------------
//Tasks:
      // 1. Create a Date object for current date & time.
      let now = new Date();

// 2. Extract and display:
                  //  * Year
                  //  * Month (human readable)
                 //   * Date
                    //* Day of week
                   // * Hours, minutes, seconds


                   let year = now.getFullYear();

// Month (0–11 → human readable)
let months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];
let month = months[now.getMonth()];

let date = now.getDate();

// Day of week
let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
let day = days[now.getDay()];

let hours = now.getHours();
let minutes = now.getMinutes();
let seconds = now.getSeconds();

console.log("Year:", year);
console.log("Month:", month);
console.log("Date:", date);
console.log("Day:", day);
console.log("Time:", hours, minutes, seconds);

      //3. Display the date in this format:
                   // DD-MM-YYYY HH:mm:ss




function pad(num) {
  return num < 10 ? "0" + num : num;
}

let formattedDate =
  pad(date) + "-" +
  pad(now.getMonth() + 1) + "-" +
  year + " " +
  pad(hours) + ":" +
  pad(minutes) + ":" +
  pad(seconds);

console.log(formattedDate);




//Assignment 2: Date Comparison & Validation (Beginner → Intermediate)
//--------------------------------------------------------------------

 //Given:
      //let enrollmentDeadline = new Date("2026-01-20");

Tasks:
  1.//Check if:
    //  * Today is before deadline → "Enrollment Open"
    //  * Today is after deadline → "Enrollment Closed"
let enrollmentDeadline = new Date("2026-01-20");
let today = new Date();

if (today < enrollmentDeadline) {
  console.log("Enrollment Open");
} else {
  console.log("Enrollment Closed");
}





  2.// Validate user input date:
   //   * Input: "2026-02-30"
   //   * Detect whether the date is valid or invalid


let input = "2026-02-30";
let inputDate = new Date(input);

// Validation logic
if (
  inputDate.getFullYear() == 2026 &&
  inputDate.getMonth() == 1 &&     // February = 1
  inputDate.getDate() == 30
) {
  console.log("Valid Date");
} else {
  console.log("Invalid Date");
}










//Assignment 3: Age Calculator (Intermediate)
//-------------------------------------------
//Input:
    let dob = "2000-05-15";


//Tasks:
       // 1. Calculate exact age in years


       let dob1 = "2000-05-15";

let birthDate = new Date(dob);
let todayDate = new Date();

let age = todayDate.getFullYear() - birthDate.getFullYear();

let monthDiff = todayDate.getMonth() - birthDate.getMonth();
let dayDiff = todayDate.getDate() - birthDate.getDate();

// Adjust if birthday not yet occurred this year
if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
  age--;
}

console.log("Age:", age);
