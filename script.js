
const inputA = document.getElementById("inputA");
const inputB = document.getElementById("inputB");

// 2D ARRAY: Stores A, B, SUM and CARRY
const truthTable = [
    [0, 0, 0, 0],
    [0, 1, 1, 0],
    [1, 0, 1, 0],
    [1, 1, 0, 1]
];

function updateOutputs() {

    // Get input values
    let A = Number(inputA.value);
    let B = Number(inputB.value);

    // Search for matching inputs in the array
    let result = truthTable.find(row =>
        row[0] === A && row[1] === B
    );

    // Get SUM and CARRY from the array
    let SUM = result[2];
    let CARRY = result[3];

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
