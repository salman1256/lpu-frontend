function saveData()
{
    localStorage.setItem("username", document.getElementById("username").value);
    localStorage.setItem("uemail", document.getElementById("useremail").value)
    alert('Registration Success');
}
function displayData()
{
    const username = localStorage.getItem("username");
    const useremail = localStorage.getItem("uemail");
    if ((username != null) || (useremail != null)) {
        document.getElementById("result").innerHTML =
            "Hi!! <b> " + username + "</b>"
            + "Your eamil is <b> " + useremail + "</b>";
    }
    else
    {
        document.getElementById("result").innerHTML = "Welcome Guest";
    }
}

function show() {
    var p = document.getElementById('my-para');
    console.log('First Result')
    console.log(p)
    var span2 = document.querySelector('#span-2');
    console.log('Second Result')
    console.log(span2);
    var spans = document.querySelectorAll('p span');
    console.log('Third Result')
    console.log(spans);


}