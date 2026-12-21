// LIBRARIES
import { auth } from '@/lib/betterAuth/server/auth';

const handler = auth.handler;
export { handler as GET, handler as POST };