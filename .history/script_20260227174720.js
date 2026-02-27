    const boardElement = document.getElementById("board");
    const createBtn = document.getElementById("createBoardBtn");

    let board = [];
    let N = 8;

    createBtn.addEventListener("click", () => {
    N = parseInt(document.getElementById("boardSize").value);
    createBoard(N);
    });

    function createBoard(size) {
    board = Array.from({ length: size }, () =>
        Array(size).fill(0)
    );

    boardElement.innerHTML = "";
    boardElement.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {

        const cell = document.createElement("div");
        cell.classList.add("cell");

        if ((row + col) % 2 === 0) {
            cell.classList.add("light");
        } else {
            cell.classList.add("dark");
        }

        cell.dataset.row = row;
        cell.dataset.col = col;

        cell.addEventListener("click", toggleQueen);

        boardElement.appendChild(cell);
        }
    }
    }

    function getCell(row, col) {
    return boardElement.children[row * N + col];
    }

    function clearConflicts() {
    document.querySelectorAll(".conflict")
        .forEach(c => c.classList.remove("conflict"));
    }

    function isSafe(row, col) {

    // check row
    for (let c = 0; c < N; c++) {
        if (board[row][c] === 1 && c !== col) return false;
    }

    // check column
    for (let r = 0; r < N; r++) {
        if (board[r][col] === 1 && r !== row) return false;
    }

    // diagonals
    for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
        if (board[r][c] === 1) {
            if (Math.abs(r - row) === Math.abs(c - col) &&
                !(r === row && c === col)) {
            return false;
            }
        }
        }
    }

    return true;
    }

    function highlightConflicts(row, col) {

    for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {

        if (board[r][c] === 1) {

            if (
            r === row ||
            c === col ||
            Math.abs(r - row) === Math.abs(c - col)
            ) {
            getCell(r, c).classList.add("conflict");
            }
        }
        }
    }
    }

    function toggleQueen(e) {

    clearConflicts();

    const cell = e.target;
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);

    // remove queen
    if (board[row][col] === 1) {
        board[row][col] = 0;
        cell.textContent = "";
        return;
    }

    // try placing
    board[row][col] = 1;

    if (!isSafe(row, col)) {
        highlightConflicts(row, col);
        board[row][col] = 0;
        return;
    }

    function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

    cell.textContent = "👑";
    }

    createBoard(N);