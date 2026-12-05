// Shapes follow the Strapi v4 REST API

export interface IMedia {
  id: number;
  attributes: {
    url: string;
    name?: string;
  };
}

export interface ICategory {
  id: number;
  attributes: {
    title: string;
    createdAt?: string;
  };
}

export interface IProductAttributes {
  title: string;
  description: string;
  price: number;
  stock: number;
  thumbnail: { data: IMedia | null };
  images?: { data: IMedia[] | null };
  categories: { data: ICategory[] };
  createdAt?: string;
  updatedAt?: string;
}

export interface IProduct {
  id: number;
  attributes: IProductAttributes;
}

export interface IPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface IProductsResponse {
  data: IProduct[];
  meta: { pagination: IPagination };
}

export interface IProductResponse {
  data: IProduct;
}

export interface ICategoriesResponse {
  data: ICategory[];
  meta: { pagination: IPagination };
}

export interface IUser {
  id: number;
  username: string;
  email: string;
  admin?: boolean;
  blocked?: boolean;
  createdAt?: string;
}

export interface IAuthResponse {
  jwt: string;
  user: IUser;
}

export interface ICartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  stock: number;
  quantity: number;
}
