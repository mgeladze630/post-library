const input = document.getElementById('postIdInput');
const btnOne = document.getElementById('viewPostBtn');
const btnAll = document.getElementById('viewAllBtn');
const container = document.getElementById('postsContainer');
const loader = document.getElementById('loading');

function toggleLoading(state){
    loader.style.display = state ? "block" : "none";
}

function buildPost(postData){

    const wrapper = document.createElement("div");
    wrapper.className = "post-card";

    const postTitle = document.createElement("div");
    postTitle.className = "post-title";
    postTitle.textContent = postData.title;

    const postBody = document.createElement("div");
    postBody.className = "post-body";
    postBody.textContent = postData.body;

    wrapper.append(postTitle, postBody);

    return wrapper;
}

function displayError(text){
    const errorElement = document.createElement("p");
    errorElement.className = "error-message";
    errorElement.textContent = text;

    container.appendChild(errorElement);
}

async function getPost(id){

    toggleLoading(true);
    container.innerHTML = "";

    try{

        const req = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

        if(!req.ok){
            throw new Error("request failed");
        }

        const data = await req.json();

        const card = buildPost(data);
        container.appendChild(card);

    }catch(e){

        displayError("could not fetch the posts");

    }finally{

        toggleLoading(false);

    }
}

async function getAllPosts(){

    toggleLoading(true);
    container.innerHTML = "";

    try{

        const req = await fetch("https://jsonplaceholder.typicode.com/posts");

        if(!req.ok){
            throw new Error("request failed");
        }

        const list = await req.json();

        for(let i = 0; i < list.length; i++){
            const element = buildPost(list[i]);
            container.appendChild(element);
        }

    }catch(e){

        displayError("There has been an error");

    }finally{

        toggleLoading(false);

    }
}

btnOne.addEventListener("click", () => {

    const value = input.value.trim();

    if(value && value >= 1 && value <= 100){
        getPost(value);
    }else{
        container.innerHTML = "";
        displayError("Please enter the right ID (1-100)");
    }

});

btnAll.addEventListener("click", () => {
    getAllPosts();
});