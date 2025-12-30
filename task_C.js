async function GetPosts(callback) {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts");
    let data = await response.json();
    data.sort(function(a, b) {
        if(a.title.length > b.title.length) {
            return -1;
        }
        if(a.title.length < b.title.length) {
            return 1;
        }
        return 0;
    })
    return data;
}

async function GetComments(callback) {
    let respone = await fetch("https://jsonplaceholder.typicode.com/comments");
    let data = await respone.json();
    data.sort(function(a, b) {
        if(a.name.length > b.name.length) {
            return 1;
        }
        if(a.name.length < b.name.length) {
            return -1;
        }
        return 0;
    })
    return data;
}


async function GetUsers() {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let data = await response.json();
    data.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone,
    }))
    return data;

}

async function GetTodos() {
    let reponse = await fetch("https://jsonplaceholder.typicode.com/todos");
    let data = await reponse.json();
    data.filter(todo => !todo.completed);
    return data;
}

(async () => {
    console.log(await GetPosts());
    console.log(await GetComments());
    console.log(await GetUsers());
    console.log(await GetTodos());
})();