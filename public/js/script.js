// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})();

const data = [
  { name: "Ram", dept: "IT" },
  { name: "Ravi", dept: "HR" },
  { name: "Sita", dept: "IT" },
  { name: "John", dept: "Finance" }
];

function displayData(items) {
  const container = document.getElementById("container");
  container.innerHTML = "";

  items.forEach(item => {
    const div = document.createElement("div");
    div.textContent = item.name + " - " + item.dept;
    container.appendChild(div);
  });
}

function filterData(category) {
  if (category === "all") {
    displayData(data);
  } else {
    const filtered = data.filter(item => item.dept === category);
    displayData(filtered);
  }
}

// Show all data initially
displayData(data);

