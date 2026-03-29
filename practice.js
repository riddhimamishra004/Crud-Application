function render() {
  tableBody.innerHTML = "";
  for (let i = 0; i < users.length; i++) {
    let user = users[i];
    let tr = document.createElement("td");
    let id = document.createElement("td");
    let name = document.createElement("td");
    let action = document.createElement("td");
    let edit = document.createElement("button");
    edit.className = "edit-btn";
    let delet = document.createElement("button");
    delet.className = "delet-btn";
    id.innerHTML=user.id;
    name.innerHTML=user.name;
    email.innerHTML=user.email;
edit.innerHTML="edit";
edit.innerHTML="delete";
  }
}