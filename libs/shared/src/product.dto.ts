export interface Product {
  id: number;
  name: string;
  price: number;
}

export class CreateProductDto {
  name!: string;
  price!: number;
}
