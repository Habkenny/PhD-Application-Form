const form = document.getElementById("phdForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const requiredFields = [
    "fullName",
    "email",
    "phone",
    "nationality",
    "degree",
    "university",
    "gradYear",
    "proposalTitle",
    "proposalSummary",
    "proposalFile",
    "cvFile",
    "referee1Name",
    "referee1Email",
    "referee2Name",
    "referee2Email",
    "referee3Name",
    "referee3Email",
    "consent",
  ];

  let valid = true;

  requiredFields.forEach((name) => {
    const field = form.elements[name];
    if (!field) return;
    if (field.type === "checkbox") {
      if (!field.checked) valid = false;
    } else if (field.type === "file") {
      if (!field.files.length) {
        valid = false;
        alert(`${field.name} is required!`);
      } else if (field.files[0].type !== "application/pdf") {
        valid = false;
        alert(`${field.name} must be a PDF!`);
      }
    } else if (!field.value.trim()) {
      valid = false;
      alert(`${field.name} is required!`);
    }

    // Email validation
    if (field.type === "email" && field.value) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(field.value)) {
        valid = false;
        alert(`Invalid email: ${field.value}`);
      }
    }
  });

  if (valid) {
    alert("Application submitted successfully!");
    form.reset();
  }
});
