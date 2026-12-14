const inventario = [
  { codigo: "P-001", nombre: "Cuaderno argollado", precio: 8500, stock: 12, categoria: "cuadernos" },
  { codigo: "P-002", nombre: "Lápiz HB", precio: 1200, stock: 40, categoria: "escritura" },
  { codigo: "P-003", nombre: "Borrador de nata", precio: 800, stock: 3, categoria: "borradores" },
  { codigo: "P-004", nombre: "Colores x12", precio: 14500, stock: 0, categoria: "arte" },
  { codigo: "P-005", nombre: "Regla 30 cm", precio: 2500, stock: 7, categoria: "geometria" },
  { codigo: "P-006", nombre: "Block iris", precio: 6000, stock: 4, categoria: "arte" }
];

inventario.filter((p) => p.stock < 5).forEach((p) => console.log(`Reabastecer: ${p.nombre} (${p.stock})`));

console.log(inventario.filter((p) => p.categoria === "arte").map((p) => p.nombre));

console.log(inventario.find((p) => p.codigo === "P-004").nombre);

console.log(inventario.some((p) => p.stock === 0));

console.log(`Total de unidades: ${inventario.reduce((acc, p) => acc + p.stock, 0)}`);

console.log(`Valor del inventario: $${inventario.reduce((acc, p) => acc + p.precio * p.stock, 0)}`);

console.log([...inventario].sort((a, b) => a.precio - b.precio).map((p) => p.nombre).join(" < "));

console.log(inventario[0].nombre);