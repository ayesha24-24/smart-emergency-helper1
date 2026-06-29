const saveBtn =
document.getElementById("saveBtn");

const contactList =
document.getElementById("contactList");

displayContacts();

saveBtn.addEventListener(
"click",
function(){

    let name =
    document.getElementById("name").value;

    let phone =
    document.getElementById("phone").value;

    if(name === "" || phone === ""){
        alert("Please fill all fields");
        return;
    }

    let contacts =
    JSON.parse(
        localStorage.getItem("contacts")
    ) || [];

    contacts.push({
        name: name,
        phone: phone
    });

    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";

    displayContacts();

});
function displayContacts(){

    let contacts =
    JSON.parse(
        localStorage.getItem("contacts")
    ) || [];

    contactList.innerHTML = "";

    contacts.forEach(function(contact){

       contactList.innerHTML += `
<div style="
background:white;
padding:15px;
margin:10px;
border-radius:10px;
">

<h3>${contact.name}</h3>
<p>${contact.phone}</p>

<button
onclick="sendSOS('${contact.phone}')">
🚨 Send SOS
</button>

<button
onclick="deleteContact('${contact.phone}')">
Delete
</button>

</div>
`;
    });

}
function deleteContact(phone){

    let contacts =
    JSON.parse(
        localStorage.getItem("contacts")
    ) || [];

    contacts = contacts.filter(function(contact){
        return contact.phone !== phone;
    });

    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );

    displayContacts();
}
function sendSOS(phone){

    navigator.geolocation.getCurrentPosition(
        function(position){

            let lat =
            position.coords.latitude;

            let lon =
            position.coords.longitude;

            let locationLink =
            `https://maps.google.com/?q=${lat},${lon}`;

            let message =
            `🚨 Emergency! I need help.

My location:
${locationLink}`;

            window.open(
            `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
            );

        }
    );

}