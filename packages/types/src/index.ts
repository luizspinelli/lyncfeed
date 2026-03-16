// Shared types between web and api

export interface Feed {
  id: string;
  title: string;
  url: string;
  createdAt: Date;
}

export interface User {
  id: string;
  email: string;
  role: 'ADMIN' | 'MEMBER' | 'VIEWER';
}
