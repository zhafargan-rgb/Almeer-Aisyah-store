let selectedPackage = "";
let selectedPrice = "";
let selectedPayment = "";

document.querySelectorAll(".package").forEach(item => {

    item.addEventListener("click", () => {

        document.querySelectorAll(".package")
        .forEach(p => p.classList.remove("selected"));

        item.classList.add("selected");

        selectedPackage = item.dataset.name;
        selectedPrice = item.dataset.price;
    });

});


function buatPesan() {

    const username =
        document.getElementById("username").value;

    return encodeURIComponent(
`Halo, saya ingin top up Robux.

Username Roblox: ${username}
Paket: ${selectedPackage}`
    );
}

function pesanWA1() {
    window.open(
        `https://wa.me/6287722762397?text=${buatPesan()}`,
        "_blank"
    );
}

function pesanWA2() {
    window.open(
        `https://wa.me/6281617327393?text=${buatPesan()}`,
        "_blank"
    );
}