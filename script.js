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

    function toggleQueen(e) {
    const cell = e.target;
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);

    if (board[row][col] === 0) {
        board[row][col] = 1;
        cell.textContent = "👑";
    } else {
        board[row][col] = 0;
        cell.textContent = "";
    }
    }

    createBoard(N);