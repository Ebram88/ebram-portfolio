const words = [
    "Embedded Systems Engineer",
    "Robotics Expert",
    "Mechatronics Developer",
    "IoT Engineer"
];

let i = 0;
let j = 0;

function type() {
    const el = document.getElementById("typing");

    el.innerHTML = words[i].substring(0, j);

    j++;

    if (j > words[i].length) {
        j = 0;
        i = (i + 1) % words.length;
    }

    setTimeout(type, 120);
}

type();