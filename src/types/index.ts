export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Account {
  id: string;
  title: string;
  username: string;
  password?: string;
  pin?: string;
  notes?: string;
  category: AccountCategory;
  createdAt: Date;
  updatedAt: Date;
}

export enum AccountCategory {
  SOCIAL_MEDIA = 'social_media',
  BANKING = 'banking',
  EMAIL = 'email',
  WORK = 'work',
  SHOPPING = 'shopping',
  OTHER = 'other',
}