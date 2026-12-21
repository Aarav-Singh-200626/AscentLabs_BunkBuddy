const total_percent = document.getElementById("total_percent");
const total_held = document.getElementById("total_held");
const total_attended = document.getElementById("total_attended");
const total_semester = document.getElementById("total_semester");
const total_result = document.getElementById("total_result");
const total_error = document.getElementById("total_error");
const total_hint = document.getElementById("total_hint");

function check_total() {
    const message = validate_total();
    if (message !== "") {
        total_error.textContent = message;
        total_result.textContent = "";
        total_hint.hidden = false;
    }

    else {
        if (window.matchMedia("(max-width: 600px)").matches) {
            total_error.textContent = "All good! Scroll down to view your attendance";
        }
        else {
            total_error.textContent = "All good!";
        }
        total_hint.hidden = true;
        const percent = Number(total_percent.value);
        const attended = Number(total_attended.value);
        const held = Number(total_held.value);
        let semester;
        if (total_semester.value === "") {
            semester = Infinity;
        }
        else {
            semester = Number(total_semester.value);
        }

        const result = calculate_total(percent, attended, held, semester);
        total_result.textContent = result;
    }
}

function validate_total() {
    if (total_percent.value === "" || Number(total_percent.value) < 1 || Number(total_percent.value) > 99) {
        return "Please Enter Minimum Attendance between 1 and 99 (You cannot miss a single class with 100% minimum)";
    }

    if (total_held.value === "" || Number(total_held.value) < 1) {
        return "Please Enter Classes Held to be 1 or higher";
    }

    if (total_attended.value === "" || Number(total_attended.value) < 0) {
        return "Please Enter Attended Classes to be 0 or higher";
    }

    if (Number(total_attended.value) > Number(total_held.value)) {
        return "Attended classes can't be more than classes held";
    }

    if (total_semester.value !== "" && Number(total_held.value) > Number(total_semester.value)) {
        return "Semester total is too low. It must be at least the classes held";
    }

    if (!Number.isInteger(Number(total_held.value)) || !Number.isInteger(Number(total_attended.value)) || (total_semester.value !== "" && !Number.isInteger(Number(total_semester.value)))) {
        return "Please Enter Whole numbers, Half a class doesn't count";
    }

    return "";
}

function calculate_total(percent, attended, held, semester) {

    const p = percent; //Minimum Attendance
    const x = attended; //Attended Classes
    const y = held; //Classes Held
    const z = semester; //Total Classes across the Semester
    const c = x / y * 100;

    if (z === Infinity) {
        if (100 * x < p * y) {
            const extra = Math.ceil((p * y - 100 * x) / (100 - p));

            return `Current Attendance: ${c.toFixed(2)}% \nYour attendance is below minimum, Attend ${extra} classes in a row to get to ${p}%`;
        }
        else if (100 * x > p * y) {
            const bunks = Math.floor((100 * x - p * y) / p);

            return `Current Attendance: ${c.toFixed(2)}% \nYou can relax, Bunk ${bunks} classes and you'll still be at or above ${p}%`;
        }
        else {
            return `Current Attendance: ${c.toFixed(2)}% \nYou're exactly at ${p}%. Don't bunk any.`;
        }
    }

    else {
        if (100 * x < p * y) {
            const extra = Math.ceil((p * y - 100 * x) / (100 - p));

            if (y + extra > z) {
                return `Current Attendance: ${c.toFixed(2)}% \nCannot Recover\nYou need ${extra} classes to reach ${p}% but can attend only ${z - y} more`;
            }
            else {
                return `Current Attendance: ${c.toFixed(2)}% \nCan Recover\nAttend ${extra} classes in a row to reach ${p}%`;
            }
        }

        if (100 * x > p * y) {
            const bunks = Math.floor((100 * x - p * y) / p);

            if (bunks >= z - y) {
                return `Current Attendance: ${c.toFixed(2)}% \nCan Bunk All Remaining classes and stay at/above ${p}%`;
            }
            else {
                return `Current Attendance: ${c.toFixed(2)}% \nCan Bunk ${bunks} classes right now and stay at/above ${p}%`;
            }
        }

        return `Current Attendance: ${c.toFixed(2)}% \nYou're exactly at ${p}%. Don't bunk any.`;
    }
}

total_percent.addEventListener("input", check_total);
total_held.addEventListener("input", check_total);
total_attended.addEventListener("input", check_total);
total_semester.addEventListener("input", check_total);
