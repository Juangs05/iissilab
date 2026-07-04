"use strict";

const userValidator = {
  validate: function (formData) {
    let errors = [];
    let username = formData.get("username");
    if (username.length < 3) {
      errors.push("El nombre de usuario debe tener al menos 3 caracteres.");
    }

    return errors;
  },
};

export { userValidator };
