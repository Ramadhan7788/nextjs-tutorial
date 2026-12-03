import { NextResponse } from 'next/server';
import connectDB from '@/utils/db';
import Post from '@/models/Post';

export const GET = async (request: Request) => {
  try {
    await connectDB();
    const posts = await Post.find();

    return new NextResponse(JSON.stringify(posts), { status: 200 });
  } catch (err) {
    return new NextResponse('Failed to fetch posts', { status: 500 });
  }
};
