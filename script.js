document.addEventListener("DOMContentLoaded", function () {

    // LOGIN
    document.getElementById("loginForm").addEventListener("submit", function (event) {

        event.preventDefault();

        let userId = document.getElementById("loginUserId").value;
        let password = document.getElementById("loginPassword").value;

        let savedUserId = localStorage.getItem("userId");
        let savedPassword = localStorage.getItem("password");

        let message = document.getElementById("loginMessage");

        if (userId === "" || password === "") {
            message.innerHTML = "Please enter User ID and Password.";
            message.style.color = "red";
            return;
        }

        if (userId === savedUserId && password === savedPassword) {

            message.innerHTML = "Login Successful!";
            message.style.color = "green";

            setTimeout(function () {

                document.getElementById("loginForm").style.display = "none";

                document.getElementById("dashboard").style.display = "block";

            }, 500);

        } else {

            message.innerHTML = "Invalid User ID or Password.";
            message.style.color = "red";
        }

    });


    // MONEY TRANSFER BUTTON
    window.showTransfer = function () {

        document.getElementById("transferSection").style.display = "block";

    };


    // TRANSFER MONEY
    window.transferMoney = function () {

        let toAccount = document.getElementById("toAccount").value;
        let ifsc = document.getElementById("ifsc").value;
        let beneficiary = document.getElementById("beneficiary").value;
        let amount = Number(document.getElementById("transferAmount").value);

        let message = document.getElementById("transferMessage");

        if (
            toAccount === "" ||
            ifsc === "" ||
            beneficiary === "" ||
            amount <= 0
        ) {

            message.innerHTML = "Please fill all details correctly.";
            message.style.color = "red";

            return;
        }

        message.innerHTML =
            "₹" + amount + " transferred successfully to " + beneficiary + "!";

        message.style.color = "green";

    };

});