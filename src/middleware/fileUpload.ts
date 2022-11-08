import { Request, Response, NextFunction } from "express";
import express from "express";

import path from "path";

import multer, { FileFilterCallback } from "multer";
import { ensureDirectory } from "../utils/ensureDirectory";
import { UPLOAD_DIRECTORY } from "../constants/uploadDirectory";

type DestinationCallback = (error: Error | null, destination: string) => void;
type FileNameCallback = (error: Error | null, filename: string) => void;

const filestorage = multer.diskStorage({
  destination: (
    request: Request,
    file: Express.Multer.File,
    callback: DestinationCallback
  ): void => {
    callback(null, UPLOAD_DIRECTORY);
  },

  filename: (
    req: Request,
    file: Express.Multer.File,
    callback: FileNameCallback
  ): void => {
    const uniquePreFix = Date.now();
    const _id = req.params.id || uniquePreFix;

    callback(null, _id + path.extname(file.originalname));
  },
});

const fileFilter = (
  request: Request,
  file: Express.Multer.File,
  callback: FileFilterCallback
): void => {
  if (
    file.mimetype === "image/png" ||
    file.mimetype === "image/jpg" ||
    file.mimetype === "image/jpeg"
  ) {
    callback(null, true);
  } else {
    callback(null, false);
  }
};

const options = {
  storage: filestorage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 1024 * 1024 * 5,
  },
};

export const fileUpload = multer(options);

export const fileUploadMiddleware = (cover: string) => {
  return function (req: Request, res: Response, next: NextFunction) {
    const uploadedFile = fileUpload.single(cover);

    return uploadedFile(req, res, function (err) {
      if (err instanceof multer.MulterError) {
        // A Multer error occurred when uploading.
        return res.status(500).send({ message: err.message });
      } else if (err) {
        // An unknown error occurred when uploading.
        return res.status(501).send({ message: err.message });
      } else {
        return next();
      }
    });
  };
};
