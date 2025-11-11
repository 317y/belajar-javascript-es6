const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

delay(500).then (() => console.log("Waktu sudah setengah detik"));

const fetchApi = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
        //console.log(response);

        if (!response.ok) {
            throw new Error(`Error: ${response.status}`)
        }

        const data = await response.json();
        console.log(data)
    } catch (error) {
        console.log("Error fetching data:", error.message)
    }
    
}