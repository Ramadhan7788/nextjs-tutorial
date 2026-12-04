import mongoose, { Model } from 'mongoose';

const { Schema } = mongoose;

export interface IPost {
  _id: string;
  title: string;
  description: string;
  image: string;
  content: string;
  username: string;
}

const postSchema = new Schema<IPost>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Post: Model<IPost> =
  mongoose.models.Post || mongoose.model<IPost>('Post', postSchema);

export default Post;
