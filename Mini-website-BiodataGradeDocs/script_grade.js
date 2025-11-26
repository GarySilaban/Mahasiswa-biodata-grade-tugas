
function calculateGrade() {
  const tugas = document.getElementById("tugas").value;
  const kuis  = document.getElementById("kuis").value;
  const uts   = document.getElementById("uts").value;
  const uas   = document.getElementById("uas").value;
  const absen = document.getElementById("absen").value;

  const score =
    tugas * 0.20 +
    kuis  * 0.15 +
    uts   * 0.25 +
    uas   * 0.35 +
    absen * 0.05;

  let grade = "-";
  if (score > 81) grade = "A";
  else if (score > 70) grade = "B";
  else if (score > 60) grade = "C";
  else if (score < 60) grade = "D";

  document.getElementById("finalScore").innerText = "Nilai Akhir: " + score.toFixed(2);
  document.getElementById("letterGrade").innerText = "Grade: " + grade;
}
