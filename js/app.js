
const GetData = () => {

    let url ="http://localhost:5175/api/student/1";

    //Ett fetch anrop som tar emot svaret direkt och uppdaterar webbsidan
    fetch(url)
    .then(response => response.json())
    .then(student =>{
        //Svaret kommer som ett JSON objekt. Blockeras anropet pga same origin policyn 
        //körs inte denna kod
    
        let header = document.createElement('p');
        header.textContent= student.name;

        let body = document.createElement('p');
        body.textContent= student.email;

        document.querySelector("#data").appendChild(header);
        document.querySelector("#data").appendChild(body);
    });
}

GetData();


