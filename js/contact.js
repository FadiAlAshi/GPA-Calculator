
function sendMessage(event) {
    event.preventDefault();

    var name = document.getElementById("cName").value;
    var email = document.getElementById("cEmail").value;
    var subject = document.getElementById("cSubject").value;
    var message = document.getElementById("cMessage").value;

    document.getElementById("output").innerHTML =
        "<h3>Your Submitted Information</h3>" +
        "<p><strong>Name:</strong> " + name + "</p>" +
        "<p><strong>Email:</strong> " + email + "</p>" +
        "<p><strong>Subject:</strong> " + subject + "</p>" +
        "<p><strong>Message:</strong> " + message + "</p>";
}
