
const rowsInput = document.getElementById('rowsInput');
const colsInput = document.getElementById('colsInput');
const generateBtn = document.getElementById('generateBtn');
const readBtn = document.getElementById('readBtn');
const tableContainer = document.getElementById('tableContainer');
let currentTable = null;

function generateTable(rows, cols) {
    const table = document.createElement('table');
    for (let r = 0; r < rows; r++) {
        const tr = document.createElement('tr');
        for (let c = 0; c < cols; c++) {
            const td = document.createElement('td');
            const input = document.createElement('input');
            input.type = 'text';
            input.classList.add('table-cell-input');
            input.dataset.row = r;
            input.dataset.col = c;
            td.appendChild(input);
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    return table;
}

function readTableData() {
    if (!currentTable) return;
    const data = [];
    const rows = currentTable.rows.length;
    const cols = rows > 0 ? currentTable.rows[0].cells.length : 0;

    for (let r = 0; r < rows; r++) {
        data[r] = [];
        for (let c = 0; c < cols; c++) {
            const cellInput = currentTable.rows[r].cells[c].querySelector('input');
            data[r][c] = cellInput ? cellInput.value : null;
        }
    }

    return data;
}

function prettyLogTable(data) {
    console.log('Táblázat tartalma:');
    data.forEach((row, rIndex) => {
        const rowStr = row.map((col, cIndex) => `[${rIndex},${cIndex}]: "${col}"`).join(' | ');
        console.log(rowStr);
    });
}

generateBtn.addEventListener('click', () => {
    const rows = parseInt(rowsInput.value);
    const cols = parseInt(colsInput.value);
    if (isNaN(rows) || rows < 1 || isNaN(cols) || cols < 1) {
        alert('Kérlek adj meg érvényes pozitív számokat!');
        return;
    }
    tableContainer.innerHTML = '';
    const table = generateTable(rows, cols);
    tableContainer.appendChild(table);
    currentTable = table;
    readBtn.disabled = false;
});

readBtn.addEventListener('click', () => {
    const data = readTableData();
    if (data) {
        prettyLogTable(data);
    }
});
