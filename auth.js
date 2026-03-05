firebase.auth().onAuthStateChanged((user) => {
  if (!user) {
    alert("Please log in first");
    window.location.href = "login.html";
  } else {
    console.log("User is logged in:", user.phoneNumber);
    // You can access user.uid, user.phoneNumber, etc., if needed
  }
});
