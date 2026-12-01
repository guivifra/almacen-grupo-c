# Almacén · Grupos C y D

Catálogo de materiales en castellano e inglés, publicado con GitHub Pages. Datos ficticios de `equipment.csv` y reglas del laboratorio v0.2.

## Funciones y reglas

- Búsqueda por nombre o identificador, filtros por rol y estado, comprobación de elegibilidad y descarga del CSV.
- Solo lectura: no modifica materiales, crea reservas ni guarda calificaciones.
- Elegibilidad: estado `available` **y** permiso del rol igual a `1`.
- `student`: KIT-01 y KIT-05. `teacher`: KIT-01, KIT-02 y KIT-05.
- `checked_out` y `maintenance` excluyen el préstamo para ambos roles.
- Rol desconocido: error `unknown_role`. Identificador desconocido: `unknown_item`.
- El rol es un parámetro del ejercicio; no autentica al usuario.

GitHub Pages sirve la interfaz y el CSV. No ejecuta el servidor Python ni expone el endpoint HTTP `/api/equipment`. La función `Warehouse.listAvailable` realiza la consulta equivalente en el navegador.

## Verificación

```sh
node test.cjs
node --check docs/app.js
```

## Vista local

```sh
python3 -m http.server 8080 --directory docs
```

Abre http://localhost:8080. El CSV se carga por HTTP.

## Publicación

GitHub Pages desde la rama `main`, carpeta `/docs`.

## Decisión humana

El usuario solicitó crear el repositorio y desplegar esta versión en GitHub Pages el 1 de diciembre de 2026. La aceptación del paquete por el equipo receptor del taller se registra por separado.

## Idiomas y guías

Español: `docs/index.html`. English: `docs/en.html`. Ambas versiones comparten CSV y reglas.

[Guía de prompts en castellano](PROMPTS-ALUMNADO-GRUPO-C.md) · [Student prompt guide in English](PROMPTS-STUDENTS-GROUP-C-EN.md).

Autoría: trabajo conjunto de los grupos C y D.
