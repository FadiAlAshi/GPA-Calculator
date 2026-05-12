function calculateGPA(event) {
  event.preventDefault();

  var s1 = parseInt(document.getElementById("s1").value);
  var s2 = parseInt(document.getElementById("s2").value);
  var s3 = parseInt(document.getElementById("s3").value);
  var s4 = parseInt(document.getElementById("s4").value);
  var s5 = parseInt(document.getElementById("s5").value);

  // Convert each percentage to GPA out of 4
  var g1 = (s1 / 100) * 4;
  var g2 = (s2 / 100) * 4;
  var g3 = (s3 / 100) * 4;
  var g4 = (s4 / 100) * 4;
  var g5 = (s5 / 100) * 4;

  // Average GPA
  var gpa = (g1 + g2 + g3 + g4 + g5) / 5;

  // Average percentage for letter grade
  var avg = (s1 + s2 + s3 + s4 + s5) / 5;

  // letter grade
  var letter = "";
  if (avg >= 95) {
    letter = "A+";
  } else if (avg >= 90) {
    letter = "A";
  } else if (avg >= 85) {
    letter = "A-";
  } else if (avg >= 80) {
    letter = "B+";
  } else if (avg >= 75) {
    letter = "B";
  } else if (avg >= 70) {
    letter = "B-";
  } else if (avg >= 65) {
    letter = "C+";
  } else if (avg >= 60) {
    letter = "C";
  } else if (avg >= 55) {
    letter = "C-";
  } else if (avg >= 50) {
    letter = "D+";
  } else if (avg >= 45) {
    letter = "D";
  } else {
    letter = "F";
  }

  document.getElementById("result").innerHTML =
    "<h3>Your Result</h3>" +
    "<p><b>GPA:</b> " +
    gpa.toFixed(2) +
    " / 4.0</p>" +
    "<p><b>Grade:</b> " +
    letter +
    "</p>";

  if (letter == "A" || letter == "A+") {
    document.getElementById("successSound").play();
  }
}
