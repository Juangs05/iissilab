"use strict";

import { commentsAPI_auto } from "./api/_comments.js";
import { usersAPI_auto } from "./api/_users.js";
import { messageRenderer } from "/js/renderers/messages.js";
import {sessionManager} from "./utils/session.js";


async function main() {
    let registerForm = document.getElementById("form-comment");
    registerForm.onsubmit = handleSubmitPhoto;
}

async function handleSubmitPhoto(event) {
    event.preventDefault();

    
    let urlParams = new URLSearchParams(window.location.search);
    let targetUserId = urlParams.get("targetUserId");


    let form = event.target;
    let formData = new FormData(form);

    // Add the current user ID
    formData.append("authorUserId",sessionManager.getLoggedId());
    formData.append("targetUserId",targetUserId);

    try {
        let resp = await commentsAPI_auto.create(formData);
        let newId = resp.lastId;
        window.location.href = `index.html?commentId=${newId}`;
    } catch (err) {
        messageRenderer.showErrorMessage(err.response.data.message);
    }
}


document.addEventListener("DOMContentLoaded", main);
