const $$ = (sel) => document.querySelector(sel)

const elFirstName = $$("#firstName")
const elLastName = $$("#lastName")
const elUsername = $$("#username")
const elPhone = $$("#phone")
const elCity = $$("#city")
const elEmailAddr = $$("#emailAddr")

const elForm = $$("#myForm")

const elFirstMsg = $$("#firstMsg")
const elLastMsg = $$("#lastMsg")
const elUserMsg = $$("#userMsg")
const elPhoneMsg = $$("#phoneNumMsg")
const elCityMsg = $$("#cityMsg")
const elEmailMsg = $$("#emailMsg")

window.addEventListener("load", function () {

    const firstName = localStorage.getItem("firstName");
    const lastName = localStorage.getItem("lastName");
    const username = localStorage.getItem("username");

    if (firstName && lastName && username) {
        location.href = "./game.html";
    }
});

$(document).ready(function () {
    $("#myForm").validate({
        rules: {
            firstName: {
                required: true,
                pattern: /^[a-zA-Z][a-zA-Z\d '\-]{0,28}[a-zA-Z\d]$/
            },
            lastName: {
                required: true,
                pattern: /^[a-zA-Z][a-zA-Z\d '\-]{0,28}[a-zA-Z\d]$/
            },
            theUsername: {
                required: true,
                pattern: /^[a-z][@#$%&]{3}[A-Z]\d$/
            },
            thePhone: {
                required: true,
                pattern: /^1-\d{3}-\d{3}-\d{4}$/
            },
            city: {
                required: true,
                pattern: /^[a-zA-Z\s-]{1,55}$/
            },
            theEmailAddr: {
                required: true,
                pattern: /^[a-zA-Z\d\-.]+@[a-zA-Z.]+\.(com|org)$/
            }
        },

        messages: {

            firstName: {
                required: "Please enter a first name.",
                pattern: "Invalid first name. First name can only contain letters, numbers, space, single quote, or dash. It must start with a letter and end with a letter or a number. It can only be a maximum of 30 characters."
            },

            lastName:{
                 required: "Please enter a last name.",
                pattern: "Invalid last name. Last name can only contain letters, numbers, space, single quote, or dash. It must start with a letter and end with a letter or a number. It can only be a maximum of 30 characters."
            },
            theUsername: {
                 required: "Please enter a username.",
                pattern: "Invalid username. Username must start with a lower-case letter, followed by three of any of the following characters: @, #, $, %, &, followed by an upper-case letter, and finally a single digit between 0 and 9 (inclusive)."
            },

            thePhone:{
                 required: "Please enter a phone number.",
                pattern: "Phone number must be in format 1-###-###-####."
            },

            city: {
                 required: "Please enter a city.",
                pattern: "Invalid city. City must only contain letters and have a maximum of 55 characters."
            },

            theEmailAddr: {
                 required: "Please enter an email address.",
                pattern: "Invalid email. Email address must be in the format namevalue@domain.[com|org] where namevalue is any combination of letters, numbers and dash or period. A period followed by a domain that is any combination of letters, numbers or period. Top level domain can ONLY be those listed."
            }
        },

        submitHandler: function(form){

            localStorage.setItem("firstName", elFirstName.value);
            localStorage.setItem("lastName", elLastName.value);
            localStorage.setItem("username", elUsername.value);
            localStorage.setItem("phoneNumber", elPhone.value);
            localStorage.setItem("city", elCity.value);
            localStorage.setItem("email", elEmailAddr.value);
            localStorage.setItem("lastVisit", new Date().toLocaleString());

            form.submit();
        }
    })
})
