const Joi = require("joi")


const bookValidation = Joi.object({
    title : Joi.string().required(),
    genre : Joi.string().required(),
    price : Joi.number().required(),
    year : Joi.number().integer().required()
})

