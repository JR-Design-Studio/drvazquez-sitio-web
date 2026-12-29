# Panel del blog (Sanity Studio)

https://drvazquez.sanity.studio

Aquí se escriben y editan los artículos. La web los lee de Sanity y se
actualiza sola: un cambio publicado aparece en cuestión de minutos.

## Escribir un artículo

1. **Artículos → +** para crear uno nuevo.
2. **General:** imagen principal, categorías y fecha.
3. **Español:** título, subtítulo, dirección web («Generar») y contenido.
4. **English** (opcional): lo mismo en inglés. Si se deja vacío, el artículo
   solo aparece en español.
5. **Publicar.** Mientras no se publique, es un borrador que la web no muestra.

Las palabras entre `*asteriscos*` del título salen en cursiva.

## Para desarrollo

El proyecto está definido en `project.ts` y en `../src/lib/sanity/config.ts`;
los dos deben coincidir.

```bash
npm install
npx sanity login
npm run dev      # panel en http://localhost:3333
npm run seed     # carga inicial; no sobrescribe lo que ya existe
npm run deploy   # publica el panel en https://drvazquez.sanity.studio
```
