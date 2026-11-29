
const inputA = document.getElementById("inputA");
const inputB = document.getElementById("inputB");

function updateOutputs() {

    // Get input values
    let A = Number(inputA.value);
    let B = Number(inputB.value);

    // Calculate Half Adder outputs
    let SUM = A ^ B;
    let CARRY = A & B;

    // Display outputs
    document.getElementById("sum").textContent = SUM;
    document.getElementById("carry").textContent = CARRY;

    // Highlight matching truth table row
    document.querySelectorAll("tbody tr").forEach(row => {

        let rowA = Number(row.dataset.a);
        let rowB = Number(row.dataset.b);

        row.classList.toggle(
            "active-row",
            rowA === A && rowB === B
        );

    });
}

// Update when inputs change
inputA.addEventListener("change", updateOutputs);
inputB.addEventListener("change", updateOutputs);

// Initial output
updateOutputs();
