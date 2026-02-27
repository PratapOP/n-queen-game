    const boardElement = document.getElementById("board");
    const createBtn = document.getElementById("createBoardBtn");
    const solveBtn = document.getElementById("solveBtn");
    const resetBtn = document.getElementById("resetBtn");

    let board = [];
    let N = 8;

    let solving = false;
    const DELAY = 250;

    /* =========================
    BOARD CREATION
    ========================= */

    createBtn.addEventListener("click", () => {
    if (solving) return;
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

    /* =========================
    VISUAL HELPERS
    ========================= */

    function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
    }

    function clearConflicts() {
    document.querySelectorAll(".conflict")
        .forEach(c => c.classList.remove("conflict"));
    }

    function clearBoard() {
    clearConflicts();

    for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
        board[r][c] = 0;
        getCell(r, c).textContent = "";
        }
    }
    }

    /* =========================
    N-QUEEN RULE CHECKING
    ========================= */

    function isSafe(row, col) {

    // row check
    for (let c = 0; c < N; c++) {
        if (board[row][c] === 1 && c !== col) return false;
    }

    // column check
    for (let r = 0; r < N; r++) {
        if (board[r][col] === 1 && r !== row) return false;
    }

    // diagonal check
    for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
        if (board[r][c] === 1) {
            if (
            Math.abs(r - row) === Math.abs(c - col) &&
            !(r === row && c === col)
            ) {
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

    /* =========================
    MANUAL PLAY
    ========================= */

    function toggleQueen(e) {

    if (solving) return;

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

    // try placing queen
    board[row][col] = 1;

    if (!isSafe(row, col)) {
        highlightConflicts(row, col);
        board[row][col] = 0;
        return;
    }

    cell.textContent = "👑";
    }

    /* =========================
    AUTO SOLVER (BACKTRACKING)
    ========================= */

    solveBtn.addEventListener("click", async () => {
    if (solving) return;

    solving = true;
    clearBoard();

    await solveNQueen(0);

    solving = false;
    });

    resetBtn.addEventListener("click", () => {
    if (solving) return;
    createBoard(N);
    });

    async function solveNQueen(row) {

    if (row === N) {
        return true; // solved
    }

    for (let col = 0; col < N; col++) {

        board[row][col] = 1;

        if (isSafe(row, col)) {

        const cell = getCell(row, col);

        cell.textContent = "👑";
        cell.classList.add("placing");

        await sleep(DELAY);
        cell.classList.remove("placing");

        if (await solveNQueen(row + 1)) {
            return true;
        }

        // BACKTRACK
        board[row][col] = 0;

        cell.classList.add("backtracking");
        await sleep(DELAY);

        cell.textContent = "";
        cell.classList.remove("backtracking");
        }

        board[row][col] = 0;
    }

    return false;
    }

    /* =========================
    INIT
    ========================= */

    createBoard(N);