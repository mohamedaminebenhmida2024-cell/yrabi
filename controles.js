function verif1() {
  let sel = document.getElementsByName("hhh");
  if (sel[0].checked == sel[1].checked) {
    alert("akhtar hajja");
    return false;
  }
  if (sel[0].checked == true) {
    alert("felicitation! sirine w amine 3arssou");
    return false;
  }
  if (sel[1].checked == true) {
    alert("t hot eyy");
    return false;
  }
}
