import {celebrate,Segments,Joi} from "celebrate"



export const createBookValidator =  celebrate({
    [Segments.BODY]: Joi.object().keys({
      title: Joi.string().required(),
      writer: Joi.string().required(),
      description: Joi.string().required()
      
    })
  })
  
  export const updateBookValidator= celebrate({
    [Segments.BODY]: Joi.object().keys({
      title: Joi.string(),
      writer: Joi.string(),
      description: Joi.string()
      
    })
  })