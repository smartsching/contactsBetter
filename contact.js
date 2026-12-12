"use strict";
const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {

    getElement("#save").addEventListener("click", evt => {
        const name = getElement("#name");
        const email = getElement("#email");
        const phone = getElement("#phone");
        const zip = getElement("#zip");
        const dob = getElement("#dob");

        let isValid = true;

        // check name
        if (name.value.trim() == "") {
            name.nextElementSibling.textContent = "Please enter your name.";
            isValid = false;
        } else {
            name.nextElementSibling.textContent = "";
        }

        // check email and phone (user needs at least one)
        if (email.value == "" && phone.value == "") {
            email.nextElementSibling.textContent = "Enter an email or phone number.";
            phone.nextElementSibling.textContent = "Enter an email or phone number.";
            isValid = false;
        } else {
            // check email format if something was entered
            if (email.value != "" && !email.checkValidity()) {
                email.nextElementSibling.textContent = "Please enter a valid email.";
                isValid = false;
            } else {
                email.nextElementSibling.textContent = "";
            }

            // check phone format if something was entered
            if (phone.value != "" && !phone.checkValidity()) {
                phone.nextElementSibling.textContent = "Use the format nnn-nnn-nnnn.";
                isValid = false;
            } else {
                phone.nextElementSibling.textContent = "";
            }
        }

        // check zip code
        if (zip.value == "") {
            zip.nextElementSibling.textContent = "Please enter your ZIP code.";
            isValid = false;
        } else if (!zip.checkValidity()) {
            zip.nextElementSibling.textContent = "ZIP code must be 5 numbers.";
            isValid = false;
        } else {
            zip.nextElementSibling.textContent = "";
        }

        // check date of birth
        if (dob.value == "") {
            dob.nextElementSibling.textContent = "Please enter your date of birth.";
            isValid = false;
        } else {
            const birthDate = new Date(dob.value + "T00:00:00");
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (birthDate >= today) {
                dob.nextElementSibling.textContent = "Date of birth must be in the past.";
                isValid = false;
            } else {
                dob.nextElementSibling.textContent = "";
            }
        }

        // stop the form from going to confirm.html if anything is wrong
        if (isValid == false) {
            evt.preventDefault();
        }
    });

    getElement("#reset").addEventListener("click", () => {
        // clear all the error messages
        const spans = document.querySelectorAll("span");
        for (let span of spans) {
            span.textContent = "";
        }
        getElement("#name").focus();
    });

});