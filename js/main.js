var imageInput = document.getElementById("imageInput");
var userName = document.getElementById("userName");
var userPhone = document.getElementById("userPhone");
var userEmail = document.getElementById("userEmail");
var userAddress = document.getElementById("userAddress");
var userGroup = document.getElementById("userGroup");
var userNotes = document.getElementById("userNotes");
var userFavourite = document.getElementById("userFavourite");
var userEmergency = document.getElementById("userEmergency");
var noUser = document.getElementById("noUser");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var modal = new bootstrap.Modal(document.getElementById("staticBackdrop"));
var totalContacts = document.getElementById("totalContacts");
var favourites = document.getElementById("favourites");
var emergencies = document.getElementById("emergencies");
var favouritesCount = document.getElementById("favouriteCount");
var emergenciesCount = document.getElementById("emergencyCount");
var imagePreview = document.getElementById("imagePreview");
var replaceImage = document.getElementById("replaceImage");
var preview = document.querySelector("#preview");
var numberOfContacts = document.getElementById("numberOfContacts");
var searchInput = document.getElementById("searchInput");
var msgName = document.getElementById("msgName");
var msgNumber = document.getElementById("msgNumber");
var msgEmail = document.getElementById("msgEmail");
var currentImage = "";
var newNumber = userPhone.value.trim();
var newEmail = userEmail.value.trim();
var duplicateNumber = false;
var duplicateEmail = false;
var contacts = [];
var contactIndex = 0;
if (localStorage.getItem("contacts") != null) {
  contacts = JSON.parse(localStorage.getItem("contacts"));
  displayContact();
  addToFavourite();
  addToEmergency();
  countTotal();
}else{
   displayContact();
  addToFavourite();
  addToEmergency();
  countTotal();
}
/*******************************************  add contact  *******************************************/
function addContact() {
  if (
    validationInputs(userName, "msgName") &&
    validationInputs(userEmail, "msgEmail") &&
    validationInputs(userPhone, "msgNumber")
  ) {
    for (var i = 0; i < contacts.length; i++) {
      if (i === contactIndex) continue;
      if (contacts[i].phone.toString().trim() === newNumber) {
        duplicateNumber = true;
      }
      if (contacts[i].email.toString().trim() === newEmail) {
        duplicateEmail = true;
      }
    }
    if (duplicateNumber || duplicateEmail) {
      var message = "";
      if (duplicateNumber) message += "This number already exists.";
      if (duplicateEmail) message += "This email already exists.";

      Swal.fire({
        icon: "error",
        title: "Duplicate Found!",
        text: message,
      });
      return;
    }

    var contact = {
      name: userName.value,
      phone: userPhone.value,
      email: userEmail.value,
      address: userAddress.value,
      group: userGroup.value,
      image: currentImage,
      favourite: userFavourite.checked,
      emergency: userEmergency.checked,
    };
    contacts.push(contact);
    Swal.fire({
      title: "contact added sucessfully",
      icon: "success",
      draggable: true,
    });

    localStorage.setItem("contacts", JSON.stringify(contacts));

    displayContact();
    countTotal();
    addToEmergency();
    addToFavourite();
    resetInputs();
    modal.hide();
  }
}
/*******************************************  change photo  *******************************************/

imageInput.addEventListener("change", function (e) {
  var file = e.target.files[0];

  if (!file) return;

  var reader = new FileReader();
  reader.onload = function (e) {
    var result = e.target.result;
    replaceImage.classList.add("d-none");

    preview.classList.remove("d-none");
    preview.querySelector("#imagePreview").src = result;
    currentImage = result;
  };
  reader.readAsDataURL(file);
});
/*******************************************  display contacts  *******************************************/
function displayContact(keyword ="") {
  
  var box = "";
  for (var i = 0; i < contacts.length; i++) {
    var fullNmae = contacts[i].name.split(" ");
    var firstLetter = fullNmae[0].charAt(0).toUpperCase();
    if (contacts[i].name.toLowerCase().includes(keyword.toLowerCase())) {
      box += `

<div class="col-md-6">
  <div class="contact-info">
    <div class="d-flex align-items-center">
        <div class="position-relative">
        ${
          contacts[i].image
            ? ` 
            
       <div class="contact-letter  me-3"><img src="${contacts[i].image}" class="w-100 h-100 object-fit-cover" alt="">
        </div> 

                  <span class="rounded-circle  d-flex align-items-center justify-content-center  top-icon position-absolute"><i class="fa-solid fa-star text-white"></i></span>
                   <span class="rounded-circle  d-flex align-items-center justify-content-center bottom-icon position-absolute"><i class="fa-solid fa-heart-pulse text-white"></i></span>
            
</div>
                   
                    `
            : `
        <div class="contact-letter  me-3 d-flex align-items-center justify-content-center " style="background:linear-gradient(to bottom right,${
          contacts[i].group === "Family"
            ? "oklch(76.9% .188 70.08),oklch(82.8% .189 84.429)"
            : contacts[i].group === "Friends"
            ? "#FD1D5B, #E90072"
            : contacts[i].group === "Work"
            ? "#E22BEC, #E50080"
            : contacts[i].group === "School"
            ? "#8F4CFF, #971AFB"
            : contacts[i].group === "Other"
            ? "oklch(82.8% .189 84.429),oklch(76.9% .188 70.08)"
            : "#00B0DE"
        }"><span class="text-white">${firstLetter}</span>


       </div>

       ${
         contacts[i].favourite
           ? `                     <span class="rounded-circle  d-flex align-items-center justify-content-center  top-icon position-absolute"><i class="fa-solid fa-star text-white"></i></span>
`
           : `
<span class="rounded-circle  d-none align-items-center justify-content-center  top-icon position-absolute"><i class="fa-solid fa-star text-white"></i></span>
`
       }

${
  contacts[i].emergency
    ? `
                       <span class="rounded-circle  d-flex align-items-center justify-content-center bottom-icon position-absolute"><i class="fa-solid fa-heart-pulse text-white"></i></span>

    `
    : `
                       <span class="rounded-circle  d-none align-items-center justify-content-center bottom-icon position-absolute"><i class="fa-solid fa-heart-pulse text-white"></i></span>

`
}
                
        </div>
                 

      
      
                   
                   `
        }

      <div>
         <h4>${contacts[i].name}</h4>
          <div class="contact-details d-flex align-items-center">
                    <div class="tel-icon me-2"><i class="fas fa-phone"></i></div>
                    <span>${contacts[i].phone}</span>
                  </div>

        </div>
      


    
</div>
            <div class="contact-email mt-3 d-flex align-items-center">
                <div class="email-icon text-center me-2"><i class="fa-solid fa-envelope"></i></div>
                <span>${contacts[i].email}</span>
              </div>


               <div class="contact-address mt-2 d-flex align-items-center">
                <div class="location-icon  me-2"><i class="fa-solid fa-location-dot"></i></div>
                <span>${contacts[i].address}</span>
              </div>

              <div class=" d-flex gap-2 align-items-center mt-3">
                <span class="d-flex align-items-center justify-content-center group-type"> ${
                  contacts[i].group
                }</span>

                ${
                  contacts[i].emergency
                    ? `
                                    <span class="d-flex align-items-center justify-content-center emergency-check "><i class="fa-solid fa-heart-pulse me-1"></i> Emergency</span>

                    
                    `
                    : ""
                }
              </div>


  <div class="card-footer d-flex align-items-center justify-content-between mt-3">
                <div>
                  <a  class="bg-greenlight2 text-green me-1"><i class="fa-solid fa-phone"></i></a>
                  <a  class="email-icon"><i class="fas fa-envelope"></i></a>
                </div>
                <div>
                  <button ><i class="fa-solid fa-star active" onclick="addToFavourite(${i})"></i></button>
                  <button ><i class="fa-solid  fa-heart-pulse active" onclick="addToEmergency()"></i></button>
                  <button onclick="handleUpdate(${i})"><i class="fa-solid fa-pen" ></i></button>
                   <button onclick="deleteContact(${i})"><i class="fa-solid fa-trash"></i></button>
                </div>
            


  </div>
    </div>

   
            </div>

</div>
 
      
      `;
    }
  }

  if (box == "") {
    box = `

    <div class="no-user d-flex align-items-center justify-content-center mt-5 flex-column gap-3" id="noUser">
                    <span class="d-flex align-items-center justify-content-center"> <i class="fa-solid fa-address-book"></i></span>
                    <p class="no-found">No contacts found</p>
                    <p class="add">Click "Add Contact" to get started</p>
                </div>
    `;
  }

  document.getElementById("contactInfo").innerHTML = box;
  countTotal();
}

/*******************************************  reset inputs  *******************************************/
function resetInputs() {
  userName.value = "";
  userPhone.value = "";
  userEmail.value = "";
  userAddress.value = "";
  userGroup.value = "";
  userNotes.value = "";
  userFavourite.checked = false;
  userEmergency.checked = false;
}
/*******************************************  update contact  *******************************************/
function handleUpdate(index) {
  contactIndex = index;
  userName.value = contacts[contactIndex].name;
  userPhone.value = contacts[contactIndex].phone;
  userEmail.value = contacts[contactIndex].email;
  userAddress.value = contacts[contactIndex].address;
  userGroup.value = contacts[contactIndex].group;
  userEmergency.checked = contacts[contactIndex].emergency;
  userFavourite.checked = contacts[contactIndex].favourite;

  modal.show();
  addBtn.classList.add("d-none");
  updateBtn.classList.add("d-block");
  updateBtn.classList.remove("d-none");
}
function updateContact() {
  for (var i = 0; i < contacts.length; i++) {
    if (i === contactIndex) continue;
    if (contacts[i].phone.toString().trim() === newNumber) {
      duplicateNumber = true;
    }
    if (contacts[i].email.toString().trim() === newEmail) {
      duplicateEmail = true;
    }
    if (duplicateNumber || duplicateEmail) {
      var message = "";
      if (duplicateNumber) message += "This number already exists.";
      if (duplicateEmail) message += "This email already exists.";

      Swal.fire({
        icon: "error",
        title: "Duplicate Found!",
        text: message,
      });
      return;
    }

  
  }
  
    contacts[contactIndex].name = userName.value;
    contacts[contactIndex].phone = userPhone.value;
    contacts[contactIndex].email = userEmail.value;
    contacts[contactIndex].address = userAddress.value;
    contacts[contactIndex].group = userGroup.value;
    contacts[contactIndex].favourite = userFavourite.checked;
    contacts[contactIndex].emergency = userEmergency.checked;
    contacts[contactIndex].image = currentImage || contacts[contactIndex].image;

    localStorage.setItem("contacts", JSON.stringify(contacts));
    Swal.fire({
      title: "contact updated sucessfully",
      icon: "success",
      draggable: true,
    });

    displayContact();
    resetInputs();
  modal.hide();
    countTotal();
    addBtn.classList.add("d-block");
    addBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
}

/*******************************************  delete contact  *******************************************/
function deleteContact(index) {
  contactIndex = index;

  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger",
    },
    buttonsStyling: false,
  });
  swalWithBootstrapButtons
    .fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true,
    })
    .then((result) => {
      if (result.isConfirmed) {
        contacts.splice(contactIndex, 1);
        displayContact();
        addToFavourite();
        addToEmergency();
        countTotal();
        localStorage.setItem("contacts", JSON.stringify(contacts));
        swalWithBootstrapButtons.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      } else if (
        /* Read more about handling dismissals below */
        result.dismiss === Swal.DismissReason.cancel
      ) {
        swalWithBootstrapButtons.fire({
          title: "Cancelled",
          text: "Your imaginary file is safe :)",
          icon: "error",
        });
      }
    });
}
/*******************************************  number of contacts  *******************************************/
function countTotal() {
  totalContacts.innerHTML = contacts.length;
  numberOfContacts.innerHTML = contacts.length;
  var favouriteCount = 0;
  var emergencyCount = 0;
  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].favourite) {
      favouriteCount++;
    }
    if (contacts[i].emergency) {
      emergencyCount++;
    }
  }
  favouritesCount.innerHTML = favouriteCount;
  emergenciesCount.innerHTML = emergencyCount;
}

/*******************************************  add to favourite  *******************************************/

function addToFavourite() {
  favouriteContact = "";
  for (var i = 0; i < contacts.length; i++) {
    var fullNmae = contacts[i].name.split(" ");
    var firstLetter = fullNmae[0].charAt(0).toUpperCase();
    if (contacts[i].favourite) {
      favouriteContact += `
         <div class="favourite-item mb-2  d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center gap-2 ">
                  <div>
                    <span class="favourite-avatar avatar d-flex align-items-center justify-content-center">
 ${firstLetter}
                    </span>
                  </div>
                  <div class="favourite-info">
<h6>${contacts[i].name}</h6>
<span>${contacts[i].phone}</span>
                  </div>
                </div>
                <div>

                <a  class="bg-greenlight2 text-green me-1"><i class="fa-solid fa-phone"></i></a>

                </div>

              </div>
        `;
    }
  }

  if (favouriteContact == "") {
    favourites.classList.add(
      "d-flex",
      "align-items-center",
      "justify-content-center"
    );
    favourites.innerHTML = `
        
        
        
         <p>No favourite contacts</p>`;
  } else {
    favourites.classList.remove(
      "d-flex",
      "align-items-center",
      "justify-content-center"
    );

    favourites.innerHTML = favouriteContact;
  }

  localStorage.setItem("contacts", JSON.stringify(contacts));
}
/*******************************************  add to emergency  *******************************************/

function addToEmergency() {
  emergencyContact = "";
  for (var i = 0; i < contacts.length; i++) {
    var fullNmae = contacts[i].name.split(" ");
    var firstLetter = fullNmae[0].charAt(0).toUpperCase();
    if (contacts[i].emergency) {
      emergencyContact += `
         <div class="emergency-item mb-2  d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center gap-2 ">
                  <div>
                    <span class="emergency-avatar avatar d-flex align-items-center justify-content-center">
${firstLetter}
                    </span>
                  </div>
                  <div class="emergency-info">
<h6>${contacts[i].name}</h6>
<span>${contacts[i].phone}</span>
                  </div>
                </div>
                <div>

                <a  class="bg-greenlight2 text-green me-1"><i class="fa-solid fa-phone"></i></a>

                </div>

              </div>
        `;
    }
  }

  if (emergencyContact == "") {
    emergencies.classList.add(
      "d-flex",
      "align-items-center",
      "justify-content-center"
    );
    emergencies.innerHTML = `
        
        
        
         <p>No emergency contacts</p>`;
  } else {
    emergencies.classList.remove(
      "d-flex",
      "align-items-center",
      "justify-content-center"
    );

    emergencies.innerHTML = emergencyContact;
  }

  localStorage.setItem("contacts", JSON.stringify(contacts));
}

/*******************************************  search  *******************************************/
searchInput.addEventListener("input", function (e) {
  displayContact(e.target.value);
});
/*******************************************  validation  *******************************************/
function validationInputs(element, msgId) {


  var regex = {
    userName: /^[a-zA-Z\s]{2,30}$/,
    userEmail: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    userPhone: /^(010|011|012|015)[0-9]{8}$/,
  };
  var text = element.value.trim();
  console.log(text);

  var msg = document.getElementById(msgId);
  if (text === "") {
    element.classList.add("input-error");
    msg.classList.remove("d-none");
    return false;
  }
  if (regex[element.id].test(text)) {
    element.classList.remove("input-error");
    msg.classList.add("d-none");
    return true;
  } else {
    element.classList.add("input-error");
    msg.classList.remove("d-none");
    return false;
  }
}
