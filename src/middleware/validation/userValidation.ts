import {celebrate,Segments,Joi} from "celebrate"
import {joiPasswordExtendCore} from "joi-password"

const nameValidator = Joi.string().max(30).min(3)



const joiPassword = Joi.extend(joiPasswordExtendCore);
const passwordValidator = joiPassword.string().min(8).max(20)
.minOfSpecialCharacters(1)
.minOfLowercase(1)
.minOfUppercase(1)
.minOfNumeric(1)
.noWhiteSpaces()



const mobileValidator = Joi.string().length(10).pattern(/^[0-9]+$/);



export const createUserValidator =  celebrate({
    [Segments.BODY]: Joi.object().keys({
      name: nameValidator.required(),
      email: Joi.string().email().required(),
      password: passwordValidator.required(),
      mobile: mobileValidator.required(),
    })
  })
  

  export const updateUserValidator= celebrate({
    [Segments.BODY]: Joi.object().keys({
      name: nameValidator,
      email: Joi.string().email(),
      password: Joi.string(),
      mobile: mobileValidator
    })
  })