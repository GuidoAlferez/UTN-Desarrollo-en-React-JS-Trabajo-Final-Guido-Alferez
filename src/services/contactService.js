//ACA esta el SERVICIO para INTERACTUAR con los CONTACTOS 🧠
import contacts from "../data/contacts_data"; //ACA podia ir una base de Firebass por ej. (con Fecth o una Appi)

function getContacts () { //esta funcion retorna la lista que viene de "contacts_data"
    return contacts
}

function getContactById (contact_id) { //esta funcion recibe el id de cada "contats_data"
    const contact_found = contacts.find(contact => Number(contact.id) === Number(contact_id))
    if (!contact_found){
        return null
    }else{
        return contact_found
    }
}

export {getContacts, getContactById}