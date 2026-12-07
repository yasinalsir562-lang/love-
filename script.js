let no = document.getElementById("no");

no.addEventListener("mouseover", function() {
    let x = Math.random() * (window.innerWidth - no.offsetWidth);
    let y = Math.random() * (window.innerHeight - no.offsetHeight);

    no.style.position = "fixed";
    no.style.left = x + "px";
    no.style.top = y + "px";
    no.addEventListener("mouseenter", function() {
    no.style.position = "fixed";
    no.style.left = Math.random() * 80 + "vw";
    no.style.top = Math.random() * 80 + "vh";
});
});

function yes() {
    alert("I Love You Too ❤️😍");}