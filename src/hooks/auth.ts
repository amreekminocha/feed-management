import { useCallback } from "react";
import bcrypt from "bcryptjs";
import type { User } from "../types";

const hashPassword = (password: string): string => {
  const salt = bcrypt.genSaltSync();
  return bcrypt.hashSync(password, salt);
};

const DEFAULT_USERS: User[] = [
  { id: 1, email: "demo@example.com", password: hashPassword("password123") },
  { id: 2, email: "test@user.com", password: hashPassword("testpass") },
];

const STORAGE_KEY_USERS = "app_users";
const STORAGE_KEY_CURRENT_USER = "app_current_user";

export const useAuthService = () => {
  const initializeUsers = useCallback((): void => {
    const storedUsers = localStorage.getItem(STORAGE_KEY_USERS);
    if (!storedUsers) {
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(DEFAULT_USERS));
    }
  }, []);

  const getUsersFromStorage = useCallback((): User[] => {
    const storedUsers = localStorage.getItem(STORAGE_KEY_USERS);
    return storedUsers ? JSON.parse(storedUsers) : DEFAULT_USERS;
  }, []);

  const saveUsersToStorage = useCallback((users: User[]): void => {
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
  }, []);

  const getUserFromSession = useCallback((): User | null => {
    const storedCurrentUser = localStorage.getItem(STORAGE_KEY_CURRENT_USER);
    return storedCurrentUser ? JSON.parse(storedCurrentUser) : null;
  }, []);

  const saveUserToSession = useCallback((user: User): void => {
    localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(user));
  }, []);

  const clearSession = useCallback((): void => {
    localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
  }, []);

  const authenticateUser = useCallback(
    (email: string, password: string): User | null => {
      const users = getUsersFromStorage();
      const user = users.find(
        (u) => u.email === email && bcrypt.compareSync(password, u.password)
      );
      return user || null;
    },
    [getUsersFromStorage]
  );

  const registerUser = useCallback(
    (email: string, password: string): User | null => {
      const users = getUsersFromStorage();

      const existingUser = users.find((u) => u.email === email);
      if (existingUser) {
        return null;
      }

      const maxId = users.length > 0 ? Math.max(...users.map((u) => u.id)) : 0;
      const hashedPassword = hashPassword(password);
      const newUser: User = {
        id: maxId + 1,
        email,
        password: hashedPassword,
      };

      saveUsersToStorage([...users, newUser]);
      return newUser;
    },
    [getUsersFromStorage, saveUsersToStorage]
  );

  const signInUser = useCallback(
    (email: string, password: string): User | null => {
      const user = authenticateUser(email, password);
      if (user) {
        saveUserToSession(user);
      }
      return user;
    },
    [authenticateUser, saveUserToSession]
  );

  const signUpUser = useCallback(
    (email: string, password: string): User | null => {
      const newUser = registerUser(email, password);
      if (newUser) {
        saveUserToSession(newUser);
      }
      return newUser;
    },
    [registerUser, saveUserToSession]
  );

  return {
    initializeUsers,
    getUserFromSession,
    clearSession,
    signInUser,
    signUpUser,
  };
};
