










function login() {
    let username = document.getElementById("username").value;
    let userpwd = document.getElementById("userpwd").value;
    if ((username == "sam1256") && (userpwd == "sam@1256@1256")) {
        sessionStorage.setItem("loginmsg", "Hi " + username);

        document.getElementById("msg").innerHTML = "Login Success!!!";
    }
    else {
        document.getElementById("msg").innerHTML = "Login Failed !!!";

    }
}

function success() {

    if (sessionStorage.getItem("loginmsg") != null) {
        document.getElementById("result").innerHTML
            = sessionStorage.getItem("loginmsg");
    }

}