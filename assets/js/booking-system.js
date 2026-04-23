const checkIn = (event) => {
    event.preventDefault();

    let guestInput = document.getElementById('guest-name');
    let floorInput = document.getElementById('floor-number');
    let roomInput = document.getElementById('room-number');

    let guestName = guestInput.value;
    let floorNum = parseInt(floorInput.value);
    let roomNum = parseInt(roomInput.value);


    if (!guestName || !roomNum || !floorNum) {
        alert('Please fill in this form !');
        return;
    }

    let data = document.getElementById('room-table');
    console.log(data);

    let row = data.rows[floorNum - 1];
    if (!row) {
        alert(`Floor ${floorNum} is not found`);
        return;
    }

    let cell = row.cells[roomNum];
    if (!cell) {
        alert(`Room ${roomNum} is not found`);
        return;
    }
    
    if (cell.style.backgroundColor === "rgb(204, 46, 46)" ) {
        alert(`Warnig: Room${roomNum} on Floor ${floorNum} is already occupied!`);
        return; 
    }
    
    cell.innerText = guestName;
    cell.style.backgroundColor = "#cc2e2e";
    cell.style.fontWeight = "bold";

    alert("CheckIn Successfully!");

    guestInput.value = "";
    floorInput.value = "";
    roomInput.value = "";

}

const checkOut = (event) => {
    event.preventDefault();

    let floorInput = document.getElementById('floor-number-out');
    let roomInput = document.getElementById('room-number-out');

    let floorNum = parseInt(floorInput.value);
    let roomNum = parseInt(roomInput.value);

    if (!floorNum || !roomNum) {
        alert('Please enter both floor and room numbers!');
        return;
    }

    let data = document.getElementById('room-table');

    let row = data.rows[floorNum - 1];
    if (!row) {
        alert(`Floor ${floorNum} is not found`);
        return;
    }

    let cell = row.cells[roomNum];
    if (!cell) {
        alert(`Room ${roomNum} is not found`);
        return;
    }

    if (cell.style.backgroundColor === "rgb(46, 204, 113)") {
        alert('This room is already empty!');
        return;
    }

    if (confirm(`Are you sure you want to Check-out Room ${roomNum} on Floor ${floorNum}?`)) {
        cell.innerText = `Room ${roomNum}`;
        cell.style.backgroundColor = "#2ecc71";
        cell.style.color = "white";
        cell.style.fontWeight = "normal";

        floorInput.value = "";
        roomInput.value = "";

        return;
    }
}