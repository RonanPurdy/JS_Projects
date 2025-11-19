const prompt = require("prompt-sync")()

function printInfo() {
    console.log("Contact Management System")
    console.log("--------------------------")
    console.log("1. Add a Contact")
    console.log("2. Delete a Contact")
    console.log("3. View Contacts")
    console.log("4. Search Contacts")
    console.log("5. Exit")
}

function addContact() {
    const name = prompt("Name: ")
    const email = prompt("Email: ")
    const contact = {
        name: name,
        email: email
    }
    contacts.push(contact)
    console.log("Added!")
}

function deleteContact() {
    console.log("Contact ID's")
    for (let i = 0; i < contacts.length; i++) {
        const contact = contacts[i]
        console.log((i + 1).toString() + ":", contact.name)
    }
    const number = parseInt(prompt("Enter Contact ID to delete: "))
    if (isNaN(number) || number > contacts.length) {
        console.log("Invalid Contact ID.")
        return
    }
    contacts.splice(number - 1, 1)
    console.log("Deleted!")
}

function searchContacts() {
    const searchString = prompt("Search: ").toLowerCase()
    const results = [];

    for (let contact of contacts) {
        if (contact.name.toLowerCase().includes(searchString)) results.push(contact)
    }

    listContacts(results)
}

function listContacts(contacts) {
    for (let contact of contacts) {
        console.log("################")
        console.log("Name:", contact.name)
        console.log("Email:", contact.email)
      }
    }

const contacts = []
let keepGoing = true;

printInfo()

while (keepGoing) { 
    const number = prompt("Enter an operation (1-5): ")
    console.log()
switch (number) {
    case "1":
        addContact()
        break;
    case "2":
        deleteContact()
        break; 
    case "3":
        listContacts(contacts)
        break;
    case "4":
        searchContacts()
        break;
    case "5":
        keepGoing = false;
        break;
     default:
        console.log("Unknown")  
        break; 
    }
}
