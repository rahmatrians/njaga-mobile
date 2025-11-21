import { User } from '../types';

export class AuthService {
  static async signInWithGoogle(): Promise<User> {
    // TODO: Implement Google Sign-In
    // This is a placeholder for the actual implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: '1',
          email: 'user@example.com',
          name: 'John Doe',
        });
      }, 1000);
    });
  }

  static async signOut(): Promise<void> {
    // TODO: Implement sign out logic
    return Promise.resolve();
  }
}