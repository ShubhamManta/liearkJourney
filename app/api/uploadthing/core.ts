import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const ourFileRouter = {
  imageUploader: f({
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  })
    .onUploadComplete(async ({ file }) => {
      const uploadedUrl = file.ufsUrl || file.url;
      console.log("Selected image url", uploadedUrl);
      return { url: uploadedUrl };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;