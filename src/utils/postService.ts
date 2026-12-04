import { cache } from 'react';
import mongoose from 'mongoose';
import connectDB from './db';
import Post, { IPost } from '@/models/Post';

export const getPostById = cache(async (id: string): Promise<IPost | null> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  await connectDB();

  const post = await Post.findById(id).lean<IPost | null>();

  if (!post) {
    return null;
  }

  return {
    ...post,
    _id: post._id.toString(),
  };
});
