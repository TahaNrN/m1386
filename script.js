
const form = document.getElementById("form");
const mainpass = document.getElementById("mainpass");
const Name = document.getElementById("Name");
const age = document.getElementById("age");
const id = document.getElementById("id");
const color = document.getElementById("color");
const Lname = document.getElementById("Lname");

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validation()) {
        window.location.href = mainpass
            ? 'indexmainmt13851388.html'
            : 'indexcontenttm13881385.html';
    }
});


function validation(){
    if (mainpass) {
        const mainpassValue = mainpass.value.trim();

        if (mainpassValue === "TmLl13851388") {
            setSuccessFor(mainpass, 'correct password!');
            return true;
        }

        setErrorFor(mainpass, 'Wrong password, Get out of here');
        return false;
    }

    const Namevalue=Name.value.trim();
    const agevalue=age.value.trim();
    const idvalue=id.value.trim();
    const colorvalue=color.value.trim();
    const Lnamevalue=Lname.value.trim();
    let isValid = true;
    if(Namevalue!=="mahshid" && Namevalue!=="Mahshid" && Namevalue!=='') 
        {
        setErrorFor(Name, 'name is wrong, you cant see the rest!');
        isValid = false;
    }
    else {
        setSuccessFor(Name, 'You are her?');
    }
    if(agevalue==="16"){
        setSuccessFor(age, 'age is correct');
    }
    else{
        setErrorFor(age, 'age is wrong, you are not Her!');
        isValid = false;
    }
    if(idvalue==="35"){
        setSuccessFor(id, 'id is correct');
    }
    else{
        setErrorFor(id, 'id is wrong, you are trying so hard!');
        isValid = false;
    }
    if(colorvalue==="blue" || colorvalue==="Blue"){
        setSuccessFor(color, 'color is correct');
    }
    else{
        setErrorFor(color, 'color is wrong, you dont even know your own favorite color!');
        isValid = false;
    }
    if(Lnamevalue==="taha" || Lnamevalue==="Taha"){
        setSuccessFor(Lname, 'last name is correct');
    }
        else{
        setErrorFor(Lname, 'last name is wrong, you even know my name!');
        isValid = false;
    }
    function setErrorFor(input, message){
        const small = input.nextElementSibling;
        small.innerText = message;
        input.classList.add('error');
        input.classList.remove('success');
    }
    function setSuccessFor(input, message){
        const small = input.nextElementSibling;
        small.innerText = message;
        input.classList.add('success');
        input.classList.remove('error');
    }

    return isValid;
}