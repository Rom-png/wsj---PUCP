console.log("APP JS CARGADO");
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyCkyWs07I3RwuegUlFPw_tmEfet6dKWL6Q",
  authDomain: "wsj-pucpmun.firebaseapp.com",
  projectId: "wsj-pucpmun",
  storageBucket: "wsj-pucpmun.firebasestorage.app",
  messagingSenderId: "277598598378",
  appId: "1:277598598378:web:a84fcd0dd43b64127a5393",
  measurementId: "G-BCRJPKC841"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const articlesRef = collection(db, "articles");

getDocs(articlesRef).then((querySnapshot) => {

    const container = document.querySelector("#articles-container");

    querySnapshot.forEach((doc) => {

        const articleData = doc.data();

        const article = document.createElement("article");

        article.innerHTML = `
            <span class="tag">${articleData.type || "ARTICLE"} • ${articleData.category || ""}</span>

            <h3>${articleData.title}</h3>

            <p>${articleData.content}</p>

            <small>By ${articleData.author || "WSJ PUCPMUN Team"}</small>
        `;

        container.prepend(article);

    });

});
document.addEventListener("DOMContentLoaded", function(){

    const addButton = document.querySelector(".add-button");
    const form = document.querySelector("#article-form");
    const publishButton = document.querySelector("#publish-button");
const typeSelect = document.querySelector("#type");
const imageField = document.querySelector("#image-field");
const audioField = document.querySelector("#audio-field");

typeSelect.addEventListener("change", function(){

    if(typeSelect.value === "Podcast"){

        imageField.style.display = "none";
        audioField.style.display = "block";

    }else{

        imageField.style.display = "block";
        audioField.style.display = "none";

    }

});
    const container = document.querySelector("#articles-container");


    addButton.addEventListener("click", function(){

        form.style.display = "block";

    });


    publishButton.addEventListener("click", function(){

        const title = document.querySelector("#title").value;
        const author = document.querySelector("#author").value;
        const category = document.querySelector("#category").value;
        const type = document.querySelector("#type").value;
        const content = document.querySelector("#content").value;
        const imageInput = document.querySelector("#image");
const imageFile = document.querySelector("#image").files[0];
const audioFile = document.querySelector("#audio").files[0];

let imageHTML = "";
let audioHTML = "";

if(audioFile){

    const audioURL = URL.createObjectURL(audioFile);

    audioHTML = `
        <audio controls>
            <source src="${audioURL}">
        </audio>
    `;

}

if(imageFile){

    const imageURL = URL.createObjectURL(imageFile);

    imageHTML = `
        <img src="${imageURL}" width="100%">
    `;

}
        const article = document.createElement("article");

article.className = type.toLowerCase();

article.innerHTML = `
    <span class="tag">${type} • ${category}</span>

    ${imageHTML}

    ${audioHTML}

    <h3>${title}</h3>

    <p>${content}</p>

    <small>By ${author}</small>

    <div class="article-actions">

        <button class="edit-button">Edit</button>

        <button class="delete-button">Delete</button>

    </div>
`;



        container.prepend(article);
      addDoc(collection(db, "articles"), {
    title: title,
    author: author,
    category: category,
    type: type,
    content: content,
    date: new Date()
})
.then(() => {
    console.log("Article saved in Firebase");
})
.catch((error) => {
    console.error("Error:", error);
});
        const deleteButton = article.querySelector(".delete-button");

deleteButton.addEventListener("click", function(){

    article.remove();

});
const editButton = article.querySelector(".edit-button");

editButton.addEventListener("click", function(){

    document.querySelector("#title").value = title;
    document.querySelector("#author").value = author;
    document.querySelector("#category").value = category;
    document.querySelector("#type").value = type;
    document.querySelector("#content").value = content;

    form.style.display = "block";

    article.remove();

});

        form.style.display = "none";

    });

});
