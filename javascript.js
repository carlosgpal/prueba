document.getElementById("boton").addEventListener('click', function () {
    const contenidoDelInput = document.getElementById("texto").value;
    console.log(contenidoDelInput);

    const data = JSON.stringify({
        messages: [
            {
                role: 'user',
                content: contenidoDelInput
            }
        ],
        web_access: false
    });

    const xhr = new XMLHttpRequest();
    xhr.withCredentials = true;

    xhr.addEventListener('readystatechange', function () {
        if (this.readyState === this.DONE) {
            const response = JSON.parse(this.responseText);
            document.getElementById("respuesta").innerHTML = response.result;
        }
    });

    xhr.open('POST', 'https://open-ai21.p.rapidapi.com/conversationllama');
    xhr.setRequestHeader('x-rapidapi-key', 'f778873164mshbd14da0bfba06d8p1eab3djsn888e67403762');
    xhr.setRequestHeader('x-rapidapi-host', 'open-ai21.p.rapidapi.com');
    xhr.setRequestHeader('Content-Type', 'application/json');

    xhr.send(data);
});s