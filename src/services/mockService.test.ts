import { getProducts, createSale, getProductById } from "./mockService";

describe("mockService", () => {
  test("getProducts returns initial products", async () => {
    const products = await getProducts();
    expect(Array.isArray(products)).toBe(true);
    expect(products.length).toBeGreaterThan(0);
  });

  test("createSale reduces stock and records sale", async () => {
    const products = await getProducts();
    const p = products[0];
    const variante = p.variantes[0];
    const initialStock = variante.stock;
    const venta = await createSale(p.id, variante.id, 1);
    expect(venta).toHaveProperty("id");
    const pAfter = await getProductById(p.id);
    const vAfter = pAfter?.variantes.find((v) => v.id === variante.id);
    expect(vAfter?.stock).toBe(initialStock - 1);
  });

  test("createSale throws on insufficient stock", async () => {
    const products = await getProducts();
    const p = products[1];
    const variante = p.variantes[0];
    // request huge cantidad
    await expect(createSale(p.id, variante.id, 9999)).rejects.toThrow(
      /Stock insuficiente/,
    );
  });
});
