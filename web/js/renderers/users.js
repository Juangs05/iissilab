"user strict";

import { parseHTML } from "/js/utils/parseHTML.js";

const usersRenderer = {
  asLine: function (user) {
    let html = `<p id="user-${user.userId}">
        <strong><span><img class = "rounded-circle" src = "${user.avatarUrl}" style = rounded-circle width=50px,height=50px"></span>
        <span class="userId badge bg-secondary">${user.userId}</span></strong>  <span class="username">${user.username}</span>
        <a href = "comment.html?targetUserId=${user.userId}"><button id="button-comment-${user.userId}" class="btn btn-dark"> Comentar </button></a>
    </p>`;
    return parseHTML(html);
  },

  asFoto: function(user){
    let html =`<span><img class = "rounded-circle" src = "${user.avatarUrl}" style = rounded-circle width=25px,height=25px"></span>`;
    return parseHTML(html);
  }
};

const commentRenderer = {
  asComment: function(comment){
    let html = `<span class = "comment">${comment.commentText}<p>
               Creado el: ${comment.createdAt}</span></p>`;
    return parseHTML(html);
  }

}

const hobbieRenderer = {
  asHobbie : function(hobbie,userHobbie){
    let html = `<p><span class = "comment">${hobbie.name}</span>: ${userHobbie.affinity}</span></p>`; 
    return parseHTML(html);
  }
}

export { usersRenderer,commentRenderer,hobbieRenderer };
