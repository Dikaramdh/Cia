import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface User {
    username: string;
    role: 'MEMBER' | 'ADMIN';
  }

  interface Session {
    user: {
      id: string;
      username: string;
      role: 'MEMBER' | 'ADMIN';
    } & DefaultSession['user'];
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    username?: string;
    role?: 'MEMBER' | 'ADMIN';
  }
}
