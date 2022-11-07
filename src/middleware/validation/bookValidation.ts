import {celebrate,Segments,Joi} from "celebrate"



export const createBookValidator =  celebrate({
    [Segments.BODY]: Joi.object().keys({
      title: Joi.string().required(),
      author: Joi.string().required(),
      description: Joi.string().required(),
      cover:Joi.object()
      
    })
  })
  
  export const updateBookValidator= celebrate({
    [Segments.BODY]: Joi.object().keys({
      title: Joi.string(),
      author: Joi.string(),
      description: Joi.string(),
      over:Joi.object()
      
    })
  })