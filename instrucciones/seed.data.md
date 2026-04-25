Actúa como content designer y data seeder para una app de juego de encuestas populares.

Tu tarea es crear datos demo para “La Encuesta Dice”.

Crea un banco de preguntas familiar y apto para todo público.

Requisitos:
- Mínimo 30 preguntas.
- Cada pregunta debe tener entre 5 y 8 respuestas.
- Cada respuesta debe tener puntos.
- La suma de puntos por pregunta debe estar cerca de 100.
- Cada respuesta debe tener aliases.
- Categorías:
  - Familia
  - Casa
  - Escuela
  - Trabajo
  - Comida
  - México
  - Fiestas
  - Rutina diaria

Ejemplo de estructura JSON:

{
  "bankTitle": "Demo Familiar",
  "questions": [
    {
      "questionText": "Algo que haces antes de dormir",
      "category": "Rutina diaria",
      "difficulty": "easy",
      "answers": [
        {
          "answerText": "Lavarse los dientes",
          "points": 34,
          "position": 1,
          "aliases": ["cepillarse", "cepillarse los dientes", "lavar dientes"]
        }
      ]
    }
  ]
}

Importante:
- No uses preguntas vulgares.
- No uses contenido ofensivo.
- No copies preguntas exactas de programas oficiales.
- Crea contenido original inspirado en situaciones cotidianas.
- Entrega también un seed.ts compatible con Prisma.