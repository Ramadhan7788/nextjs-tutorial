import mongoose from 'mongoose';

type MongooseGlobal = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var mongooseConn: MongooseGlobal | undefined;
}

const cached: MongooseGlobal = globalThis.mongooseConn ?? {
  conn: null,
  promise: null,
};
globalThis.mongooseConn = cached;

export default async function connectDB() {
  if (cached.conn) return cached.conn;
  cached.promise ??= mongoose.connect(process.env.MONGODB_URI!);
  cached.conn = await cached.promise;
  return cached.conn;
}
