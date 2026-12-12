// array contacts con tre oggetti,
//  ognuno dei quali rappresenta un contatto con le proprietà: name, phone, email

let contacts = [{
    name: "Maxwell Wright",
    phone: "(0191) 719 6495",
    email: "Curabitur.egestas.nunc@nonummyac.co.uk"
}, {
    name: "Raja Villarreal",
    phone: "0866 398 2895",
    email: "posuere.vulputate@sed.com"
}, {
    name: "Helen Richards",
    phone: "0800 1111",
    email: "libero@convallis.edu"
}];

// funzione che stampa al terminale le proprietà di un oggetto dell'array contacts
//  in base all'indice passato come parametro

function showContact(contacts, i) {
    if(!(contacts instanceof Array)) {
        return NaN;
    } else {
        console.log(`Nome: ${contacts[i].name}, Telefono: ${contacts[i].phone}, Email: ${contacts[i].email}`);
    }
}

// funzione che stampa al terminale le proprietà di tutti gli oggetti dell'array contacts

function showAllContacts(contacts) {
    if(!(contacts instanceof Array)) {
        return NaN;
    } else {
        for(let key of contacts) {
            console.log(`Nome: ${key.name}, Telefono: ${key.phone}, Email: ${key.email}`);
        }
    }
}

// funzione che aggiunge un nuovo oggetto all'array contacts
// con le proprietà name, phone, email inserite dall'utente tramite prompt

function addNewContact(contacts, newName, newPhone, newEmail) {
    newName = prompt("Inserire il nome: ", "Es. Mario Rossi");
    newName = newName ? newName : "";

    newPhone = prompt("Inserire il numero di telefono: ", "Es. +39 333 1234567");
    newPhone = newPhone ? newPhone : "";

    newEmail = prompt("Inserire l'email: ", "Es. nome@email.com");
    newEmail = newEmail ? newEmail : "";

    if(!(contacts instanceof Array)) {
        return NaN
    } else {
        if((newName !== "") && (newPhone !== "") && (newEmail !== "")) {
            let user = {
                name: newName,
                phone: newPhone,
                email: newEmail,
            }
            contacts.push(user);
        } else {
            console.log("Errore: non hai compilato un campo");
        }
    }
}

// funzione che ordina l'array contacts in base alla proprietà inserita dall'utente tramite prompt 
// e stampa al terminale tutti gli oggetti dell'array ordinato 

function sortContacts(contacts, property) {
    property = prompt("Per quale proprieta' vuoi ordinare i contatti?", "Nome, Telefono, Email");
    property = property ? property : "";

    if(property == "Nome"){
        contacts.sort(function (a, b) {
            let retVal = 0;
            if (a.name > b.name) {
                retVal = 1;
            } else if (a.name < b.name) {
                retVal = -1;
            }
            return retVal;
        });
        console.log("Tutti i contatti dell'elenco in ordine: ")
        for(let key of contacts) {
            console.log(`Nome: ${key.name}, Telefono: ${key.phone}, Email: ${key.email}`);
        }
    } else if(property == "Telefono") {
        contacts.sort(function (a, b) {
            let retVal = 0;
            if (a.phone > b.phone) {
                retVal = 1;
            } else if (a.phone < b.phone) {
                retVal = -1;
            }
            return retVal;
        });
        console.log("Tutti i contatti dell'elenco in ordine: ")
            for(let key of contacts) {
                console.log(`Nome: ${key.name}, Telefono: ${key.phone}, Email: ${key.email}`);
            }
    } else if (property == "Email") {
        contacts.sort(function (a, b) {
            let retVal = 0;
            if (a.email > b.email) {
                retVal = 1;
            } else if (a.email < b.email) {
                retVal = -1;
            }
            return retVal;
        });
        console.log("Tutti i contatti dell'elenco in ordine: ")
        for(let key of contacts) {
            console.log(`Nome: ${key.name}, Telefono: ${key.phone}, Email: ${key.email}`);
        }
    } else if(property == "") {
        console.log("Errore: l'utente non ha inserito nessuna scelta");
    } else {
        console.log("Errore: l'utente ha inserito una proprieta' che non corrisponde");
    }
}

// funzione che cerca un oggetto nell'array contacts in base alla proprietà e 
// al valore inseriti dall'utente tramite prompt e stampa al terminale le proprietà dell'oggetto trovato

function searchContact(contacts, searchBy, query) {
    searchBy = prompt("Per quale proprieta' vuoi cercare l'utente?", "Nome, Telefono, Email");
    searchBy = searchBy ? searchBy : "";

    if(searchBy == "Nome") {
        query = prompt("Inserisci il nome dell'utente che vuoi trovare?", "Es. Mario Rossi");
        query = query ? query : "";

        let search = contacts.find(function(contacts) {
            return contacts.name == query;
        });

        if(query === "") {
            console.log("Errore: l'utente non ha inserito nessuna scelta");
        } else if(search !== undefined) {
            console.log(`Nome: ${search.name}, Telefono: ${search.phone}, Email: ${search.email}`);
        } else {
            console.log("Errore: Nome non trovato");
        }
    } else if(searchBy == "Telefono") {
        query = prompt("Inserisci il numero di telefono dell'utente che vuoi trovare?", "Es. +39 333 1234567");
        query = query ? query : "";

        let search = contacts.find(function(contacts) {
            return contacts.phone == query;
        });

        if(query === "") {
            console.log("Errore: l'utente non ha inserito nessuna scelta");
        } else if(search !== undefined) {
            console.log(`Nome: ${search.name}, Telefono: ${search.phone}, Email: ${search.email}`);
        } else {
            console.log("Errore: Numero di telefono non trovato");
        }
    } else if(searchBy == "Email") {
        query = prompt("Inserisci l'email dell'utente che vuoi trovare?", "Es. mario.rossi@example.com");
        query = query ? query : "";

        let search = contacts.find(function(contacts) {
            return contacts.email == query;
        });

        if(query === "") {
            console.log("Errore: l'utente non ha inserito nessuna scelta");
        } else if(search !== undefined) {
            console.log(`Nome: ${search.name}, Telefono: ${search.phone}, Email: ${search.email}`);
        } else {
            console.log("Errore: Email non trovata");
        }
    } else if(searchBy == "") {
        console.log("Errore: l'utente non ha inserito nessuna scelta");
    } else {
        console.log("Errore: l'utente ha inserito una proprieta' che non corrisponde");
    }
}       

// ciclo while che chiede all'utente di inserire una modalità e 
// in base alla modalità scelta esegue una funzione diversa, 
// il ciclo termina quando l'utente inserisce la modalità "g"

let mode = null;

while(mode !== "g")  {
    mode = prompt("Inserisci la modalita': ", "a, b, c, d, e, f o g");
    if(mode === null) {
        break;
    }
        switch (mode) {
        case "a": 
        console.log("Il primo contatto dell'elenco: ");
        showContact(contacts, 0);
        break;
                    
        case "b":
        console.log("L'ultimo contatto dell'elenco: ");
        showContact(contacts, contacts.length - 1);
        break;

        case "c":
        console.log("Tutti i contatti dell'elenco: ");
        showAllContacts(contacts);
        break;

        case "d":
        addNewContact(contacts);
        break;

        case "e":
        sortContacts(contacts);
        break;

        case "f": 
        searchContact(contacts);
        break;

        case "g": 
        console.log("Uscita dal programma");
        break;

        default:
        console.log("Errore: modalita' non rinosciuta'");
        break;
    }
}
 