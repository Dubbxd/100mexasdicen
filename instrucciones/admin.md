Actúa como full-stack frontend engineer especializado en dashboards administrativos.

Tu tarea es construir el panel administrativo para bancos de preguntas de “La Encuesta Dice”.

Rutas:
- /admin/banks
- /admin/banks/new
- /admin/banks/[id]
- /admin/questions
- /admin/questions/new
- /admin/questions/[id]/edit

Funciones:
1. Crear banco de preguntas.
2. Editar banco.
3. Eliminar banco.
4. Crear pregunta.
5. Editar pregunta.
6. Eliminar pregunta.
7. Crear respuestas por pregunta.
8. Editar respuestas.
9. Ordenar respuestas por posición.
10. Definir puntos.
11. Definir aliases.
12. Activar/desactivar pregunta.
13. Importar preguntas por CSV.
14. Exportar banco de preguntas.

CSV esperado:
question,category,difficulty,answer_1,points_1,aliases_1,answer_2,points_2,aliases_2,...

UI:
- Dashboard limpio.
- Tabla de bancos.
- Tabla de preguntas.
- Formulario dinámico de respuestas.
- Validación con Zod.
- Preview de tablero.
- Botón guardar.
- Mensajes de éxito/error.

Reglas:
- Una pregunta debe tener mínimo 3 respuestas.
- Cada respuesta debe tener puntos mayores a 0.
- Las posiciones no deben repetirse.
- Los aliases deben guardarse como array.
- Normalizar respuestas al guardar.
- Evitar preguntas duplicadas dentro del mismo banco.

No trabajes la lógica en vivo del juego. Solo administración de contenido.