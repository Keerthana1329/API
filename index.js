const divContactList = document.getElementById("contactlist");
const addNew = document.getElementById('addnew');
const errorName = document.getElementById('errorName')
const errorPhone = document.getElementById('errorphone')
let itemNumber = 100;

let contactList = []
const fetchContacts = async () => {
    try {
        let data = await fetch('https://jsonplaceholder.typicode.com/users');
        contactDetails = await data.json();
        contactList = contactDetails.map((
            { id, name, phone }) => ({ id, name, phone })
        )
        loadContacts(contactList)
    } catch (error) {
        console.log(error)
    }
}

const loadContacts = (contacts) => {
    if (contacts.length > 0) {
        divContactList.appendChild(addHeader())
    }
    for (i = 0; i < contacts.length; i++) {
        const contact = addContact(contacts[i].id, contacts[i].name, contacts[i].phone)
        divContactList.appendChild(contact)
    }
}

const addContact = (id, name, phone, isheader = false) => {
    const contact = document.createElement("div")
    contact.setAttribute("class", "row border border-primary-subtle")
    contact.setAttribute('id', id);

    const nameCol = document.createElement('div')
    nameCol.setAttribute("class", "col name")
    nameCol.innerHTML = name
    contact.appendChild(nameCol)

    const namePhone = document.createElement('div')
    namePhone.setAttribute("class", "col phone border border-primary-subtle")
    namePhone.innerHTML = phone
    contact.appendChild(namePhone)

    const edit = addEditCol(isheader)
    contact.appendChild(edit)

    const deleteCol = addDeleteCol(isheader)
    contact.appendChild(deleteCol)
    return contact;
}

document.getElementById('phonebook').addEventListener("load", fetchContacts())

const addHeader = () => { 
    const header = addContact(-1, "Name", "Phone", true)
    header.setAttribute("class", header.getAttribute("class") + " bg-primary text-white")
    return header;
}

const searchContact = document.getElementById('searchcontact')
searchContact.addEventListener("keyup", () => {
    let selectedContacts = contactList.filter(a => a.name.toLowerCase().includes(searchContact.value.toLowerCase()))
    divContactList.replaceChildren();
    loadContacts(selectedContacts)
})

document.getElementById('addnew').addEventListener('click', () => {  
    if (addNew.innerHTML != 'Add') return  
    const name = document.getElementById('name').value.trim()
    const phone = document.getElementById('phone').value.trim()
    if (isEmpty(name, phone)) return

    itemNumber++;
    const newContact = addContact(itemNumber, name, phone) 
    divContactList.appendChild(newContact)                      
    contactList.push({ id:itemNumber, name: name, phone: phone })
    resetInput();     
})

const addEditCol = (isheader) => {  
    const itemColEdit = document.createElement('div')
    itemColEdit.setAttribute('class', 'col-1 py-1 '); 
    if (isheader) return itemColEdit;  

    const editImg = document.createElement("img") 
    editImg.src = "images/edit.png"
    editImg.setAttribute('style', 'width:30px')
    editImg.setAttribute('onclick', 'editItem(this)')
    itemColEdit.appendChild(editImg);  
    return itemColEdit;
}

const addDeleteCol = (isheader) => {  
    const itemColDelete = document.createElement('div')
    itemColDelete.setAttribute('class', 'col-1 py-1'); 
    if (isheader) return itemColDelete; 

    const deleteImg = document.createElement("img") 
    deleteImg.src = "images/delete.png"
    deleteImg.setAttribute('style', 'width:30px')
    deleteImg.setAttribute('onclick', 'deleteItem(this)')
    itemColDelete.appendChild(deleteImg);  
    return itemColDelete;
}

function deleteItem(item) {
    const itemRow = item.parentElement.parentElement;
    const parentcontactList = itemRow.parentElement; 
    const name = itemRow.getElementsByClassName('name')[0].innerHTML; 

    if (confirm(`Are you sure to delete this item: ${name} `)) {        
        parentcontactList.removeChild(itemRow)     

        const removeIndex= contactList.findIndex(t=>t.id == itemRow.id)       
        contactList.splice(removeIndex,1)      
        resetInput()
    }
}

function editItem(item) {  
    const itemRow = item.parentElement.parentElement;       
    const name = itemRow.getElementsByClassName('name')[0].innerHTML   
    const phone = itemRow.getElementsByClassName('phone')[0].innerHTML    
    document.getElementById('name').value = name 
    document.getElementById('phone').value = phone

    addNew.innerHTML = '✅'     
    addNew.setAttribute('onClick', `editItemText('${itemRow.id}')`) 
    errorName.innerHTML = ""
    errorPhone.innerHTML = ""
}

function editItemText(item) {  
    const name = document.getElementById('name')
    const phone = document.getElementById('phone')
    if (isEmpty(name.value.trim(), phone.value.trim())) return 

    const itemRow = document.getElementById(`${item}`)    
    if (itemRow == null) return

    itemRow.getElementsByClassName('name')[0].innerHTML = name.value  
    itemRow.getElementsByClassName('phone')[0].innerHTML = phone.value
    const editcontact = contactList.find(it => it.id == item)   
    if(editcontact != null ){
        editcontact.name = name.value 
        editcontact.phone = phone.value
    }    
    resetInput()
}

function resetInput() { 
    addNew.innerHTML = 'Add' 
    addNew.removeAttribute('onClick') 
    document.getElementById('name').value = ""
    document.getElementById('phone').value = "" 
    errorName.innerHTML = ""
    errorPhone.innerHTML = ""
}

function isEmpty(name, phone) {
    let empty = false;
    errorName.innerHTML = ""
    errorPhone.innerHTML = ""
    if (name.length == 0) {
        errorName.innerHTML = "Please enter name"       
        empty = true;
    }
    if (phone.length == 0) {       
        errorPhone.innerHTML = "Please enter Phone Number"
        empty = true;
    }
    return empty;
}