export interface Product {
  reference?: string | undefined;
  name: string | undefined;
  productUnit: 'Kilo' | 'Box' | 'Can' | 'Liter' | 'Bottle';
  reorderLevel: number | undefined;
  supplierReference: string | undefined;
  unitPrice: number | undefined;
  unitsInStock: number | undefined;
  unitsOnOrder: number | undefined;
  quantity: number | undefined;
}
