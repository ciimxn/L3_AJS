function GetUsers() {
    return fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => {
            return data.map(user => ({
                id: user.id,
                name: user.name,
                username: user.username,
                email: user.email,
                phone: user.phone,
            }))
        })
        .catch(err => console.log("Error: ", err));
}

function GetTodos() {
    return fetch("https://jsonplaceholder.typicode.com/todos")
        .then(response => response.json())
        .then(data => {
            return data.filter(todo => !todo.completed);
        })
        .catch(err => console.log("Error: ", err));
}

GetUsers().then(data => console.log(data));
GetTodos().then(data => console.log(data));