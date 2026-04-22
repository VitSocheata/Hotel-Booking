const createRoom = (event) => {
  event.preventDefault();

  let floor = document.getElementById("floorNum").value;
  let room = document.getElementById("numRoom").value;

  if (!floor || !room) {
    alert('Please fill in this form !');
    return;
  }

  localStorage.setItem("hotel_floor", floor);
  localStorage.setItem("hotel_room", room);

  console.log(room, floor);
  alert('Create Successfully')
  window.location.href = "pages/room-manager.html";
};

const handleForm = (id) => {
  const forms = document.querySelectorAll('.content-section');
  console.log(forms)

  for (let form of forms) {
    form.style.display = 'none';
  }

  const showForm = document.getElementById(id);
  if (showForm) {
    showForm.style.display = 'block';
  }
  
}

function handleExit() {
  let userChoice = confirm('Are you sure you want to exit?');

  if (userChoice == true) {
    window.location.href = "../index.html";
  }
}