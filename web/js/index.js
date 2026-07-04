"use strict";
import { usersAPI_auto } from "./api/_users.js";
import {commentsAPI_auto} from "./api/_comments.js";
import {hobbiesAPI_auto} from "./api/_hobbies.js";
import {userhobbiesAPI_auto} from "./api/_userhobbies.js";
import { usersRenderer,commentRenderer,hobbieRenderer } from "./renderers/users.js";
import { messageRenderer } from "./renderers/messages.js";
import {parseHTML} from "./utils/parseHTML.js";
import { sessionManager } from "./utils/session.js";

async function loadUsers() {
    try {
        let users = await usersAPI_auto.getAll();
        let comments = await commentsAPI_auto.getAll();
        let hobbies = await hobbiesAPI_auto.getAll();
        let usersHobbies = await userhobbiesAPI_auto.getAll();
        let usersContainer = document.getElementById("users");


        for (let user of users) {
            usersContainer.appendChild(usersRenderer.asLine(user));

            for (let hobbie of hobbies){
                for (let userHobbie of usersHobbies){
                    if (hobbie.hobbyId == userHobbie.hobbyId){
                            if (user.userId == userHobbie.userId){
                                usersContainer.appendChild(hobbieRenderer.asHobbie(hobbie,userHobbie    ));
                            }
                        }
                }
            }

            usersContainer.appendChild(parseHTML(`<p><b>COMENTARIOS</b></p>`));

            for (let comment of comments){
                if (user.userId == comment.targetUserId){
                for (let user of users){
                    if (comment.authorUserId == user.userId){
                        usersContainer.appendChild(usersRenderer.asFoto(user));
                    }
                    }            
                    usersContainer.appendChild(commentRenderer.asComment(comment));
                    usersContainer.append(parseHTML(`<p></p>`));
                }
            }
        }
        
    } catch (error) {
        console.error("Error cargando usuarios:", error);
        messageRenderer.showErrorMessage("Error cargando usuarios: " + error);
    }
}

async function hideButton(){
    let users = await usersAPI_auto.getAll();

    for (let user of users){
          let commentButton = document.getElementById(`button-comment-${user.userId}`);

          if (commentButton){
            if (!sessionManager.isLogged()|| sessionManager.getLoggedId() == user.userId){
                commentButton.style.display = "none";
            }else{
                commentButton.style.display = "inLine";
            }
        }
    }
}

async function main() {
    await loadUsers();
    hideButton();
}

document.addEventListener("DOMContentLoaded", main);