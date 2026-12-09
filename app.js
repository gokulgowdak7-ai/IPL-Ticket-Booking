
// Reusable Toast Notification Function
function showToast(message) {
    let toast = document.createElement("div");

    toast.innerText = message;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "#172554";
    toast.style.color = "white";
    toast.style.padding = "15px 25px";
    toast.style.borderRadius = "8px";
    toast.style.zIndex = "9999";

    document.body.appendChild(toast);

    setTimeout(function () {
        toast.remove();
    }, 3000);
}

// Smooth Scrolling for Book Buttons
document.addEventListener("click", function (event) {
    let button = event.target.closest("a, button");

    if (!button) return;

    let text = button.innerText.toLowerCase();

    if (text.includes("book")) {
        let bookingForm = document.querySelector("#booking") ||
                          document.querySelector("form");

        if (bookingForm) {
            event.preventDefault();

            bookingForm.scrollIntoView({
                behavior: "smooth"
            });

            showToast("Please fill the IPL booking form!");
        }
    }
});
