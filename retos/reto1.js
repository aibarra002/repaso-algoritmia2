const nombre="cuaderno argollado";
const precio=8500;
let stock=12;
const disponible=true;

console.log("producto: "+nombre);
console.log("stock: "+stock+" unidades");
console.log(`typeof nombre: string`);
console.log(`typeof precio: number`);
console.log(`typeof disponible: boolean`);

const cantidad=3;
const subtotal= precio*cantidad;
const iva= Math.round(subtotal*0.19);
const total= subtotal+iva;

console.log("subtotal: "+subtotal);
console.log("IVA: "+iva);
console.log("total: "+total);
stock-=cantidad;
const cajas=Math.floor(stock / 5);
const cuadernosSueltos=(stock % 5);

 
console.log("stock despues de la venta: "+stock);
console.log("cajas completas: "+cajas);
console.log("cuadernos sueltos: "+cuadernosSueltos);
console.log("¿Envio gratis?: "+disponible);
console.log(`"5" + 3 -> ${"5" + 3}`);
console.log(`"5" * 3 -> ${"5" * 3}`);
console.log(`"8500" === 8500 -> ${"8500" === 8500}`);
