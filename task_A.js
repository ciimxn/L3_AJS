function GetPosts(callback) {
    fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response => response.json())
        .then(data => {
            data.sort(function(a, b) {
                if(a.title.length > b.title.length) {
                    return -1;
                }
                if(a.title.length < b.title.length) {
                    return 1;
                }
                return 0;
            });
            callback(data);
        })
        .catch(err => console.log("Error: ", err));
}

function GetComments(callback) {
    fetch("https://jsonplaceholder.typicode.com/comments")
        .then(response => response.json())
        .then(data => {
            data.sort(function(a, b) {
                if(a.name.length > b.name.length) {
                    return 1;
                }
                if(a.name.length < b.name.length) {
                    return -1;
                }
                return 0;
            });
            callback(data);
        })
        .catch(err => console.log("Error: ", err));
}

GetPosts(data => console.log(data));
GetComments(data => console.log(data));