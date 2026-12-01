# Rock Retro Store

Tienda de prueba de vinilos de rock, organizada por décadas (años 60 a 2020s). Proyecto del Módulo 3 hecho con React + TypeScript + Vite.

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Abre la URL que aparece en la terminal (normalmente http://localhost:5173).

## Funcionalidades

- Registro e inicio de sesión de usuarios de prueba (se guardan en el `localStorage` del navegador, sin base de datos).
- Catálogo de 70 discos (10 por década) leído desde la API `public/api/discos.json`.
- Filtro por década.
- Carrito de compras con cantidades.
- Resumen del pedido con el total a pagar (sin pago real).

## Estructura

```
public/
  api/discos.json        API con los discos (artista, álbum, año, precio, imagen)
src/
  components/            Navbar, DecadeFilter, AlbumCard, CartDrawer, OrderSummary
  context/               Contextos de autenticación y carrito
  pages/                 Login y Store
  services/api.ts        Lectura de la API
  utils/formato.ts       Nombre de la tienda, formato de precios y décadas
  types.ts               Tipos de TypeScript
```

## Usuarios de prueba

Los usuarios viven en el `localStorage` del navegador. Para borrarlos: DevTools → Application → Local Storage → eliminar la clave `rrs_usuarios`.

Las portadas se cargan desde Wikipedia/Wikimedia.
