window.onload = function () {
    let floors = localStorage.getItem("hotel_floor");
    let rooms = localStorage.getItem("hotel_room");

    document.getElementById("hotel-status").innerText =
        `Your Hotel have ${floors} Floors and ${rooms} Rooms`;

    const tableRoom = document.getElementById('room-table');
    
    let data = "";

    for (let f = 1 ; f<= floors ; f++){
        data += `<tr>`;
        data += `<td>Floor ${f} : </td>`;

        for(let r = 1 ; r<= rooms ; r++){
            // data += `<td> null </td>`;
            data += `<td style="background-color: #2ecc71; color: white;"> Room ${r} </td>`;
        }
        data += `</tr>`;
    }
    tableRoom.innerHTML = data;
};
