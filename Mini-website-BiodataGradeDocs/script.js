
function updateProfile() {
  const name = document.getElementById("inputName").value;
  const nim = document.getElementById("inputNIM").value;
  const gender = document.getElementById("inputGender").value;
  const study = document.getElementById("inputStudy").value;

  document.getElementById("nama").innerText = "Nama: " + name;
  document.getElementById("nim").innerText = "NIM: " + nim;
  document.getElementById("gender").innerText = "Jenis Kelamin: " + gender;
  document.getElementById("Jurusan").innerText = "Program Studi: " + study;
}
