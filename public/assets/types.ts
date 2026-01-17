// types.ts
import { Ref } from '@aws-sdk/client-s3';

export interface User {
  id: string;
  email: string;
  username: string;
  name: string;
  role: string;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface UserCreate {
  email: string;
  username: string;
  name: string;
  password: string;
  role: string;
}

export interface UserUpdate {
  email?: string;
  username?: string;
  name?: string;
  password?: string;
  role?: string;
}

export interface UserDelete {
  id: string;
}

export interface AccessToken {
  token: string;
  user: User;
  expires_in: number;
  created_at: Date;
}

export interface RefreshToken {
  token: string;
  user: User;
  expires_in: number;
  created_at: Date;
}

export interface Session {
  user: User;
  token: string;
  expires_in: number;
  created_at: Date;
}

export interface File {
  id: string;
  key: string;
  bucket: string;
  size: number;
  type: string;
  etag: string;
  last_modified: Date;
  owner: User;
}

export interface FileUpdate {
  id: string;
  key?: string;
  bucket?: string;
  size?: number;
  type?: string;
  etag?: string;
  last_modified?: Date;
}

export interface FileDelete {
  id: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  expires_in: number;
  created_at: Date;
}

export interface RefreshResponse {
  token: string;
  expires_in: number;
  created_at: Date;
}

export interface UploadFileResponse {
  file: File;
  url: string;
  expires_at: Date;
}

export interface DownloadFileResponse {
  file: File;
  url: string;
  expires_at: Date;
}

export interface DeleteFileResponse {
  success: boolean;
}

export interface S3Client {
  s3: Ref;
}