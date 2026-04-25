import { PrismaClient } from "@prisma/client";
import { normalizeAnswer } from "@100-mexas-dicen/shared";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

type DemoAnswer = {
  answerText: string;
  points: number;
  aliases: string[];
};

type DemoQuestion = {
  questionText: string;
  category: string;
  difficulty: "easy" | "medium";
  answers: DemoAnswer[];
};

const questions: DemoQuestion[] = [
  {
    questionText: "Algo que haces antes de dormir",
    category: "Rutina diaria",
    difficulty: "easy",
    answers: [
      { answerText: "Lavarse los dientes", points: 32, aliases: ["cepillarse", "lavar dientes"] },
      { answerText: "Ponerse pijama", points: 21, aliases: ["cambiarse", "pijama"] },
      { answerText: "Ver el celular", points: 18, aliases: ["revisar celular", "telefono"] },
      { answerText: "Apagar luces", points: 12, aliases: ["apagar la luz", "luces"] },
      { answerText: "Poner alarma", points: 10, aliases: ["alarma", "despertador"] },
      { answerText: "Tomar agua", points: 7, aliases: ["beber agua", "vaso de agua"] }
    ]
  },
  {
    questionText: "Algo que encuentras en una mochila escolar",
    category: "Escuela",
    difficulty: "easy",
    answers: [
      { answerText: "Cuadernos", points: 30, aliases: ["libretas", "cuaderno"] },
      { answerText: "Lapices", points: 24, aliases: ["lapiz", "lapiceros"] },
      { answerText: "Libros", points: 17, aliases: ["libro", "texto"] },
      { answerText: "Goma", points: 11, aliases: ["borrador", "goma de borrar"] },
      { answerText: "Lonche", points: 10, aliases: ["comida", "lunch"] },
      { answerText: "Regla", points: 8, aliases: ["escuadra", "reglita"] }
    ]
  },
  {
    questionText: "Algo que se sirve en una fiesta familiar",
    category: "Fiestas",
    difficulty: "easy",
    answers: [
      { answerText: "Tacos", points: 28, aliases: ["taquitos", "taco"] },
      { answerText: "Pastel", points: 22, aliases: ["cake", "torta"] },
      { answerText: "Refresco", points: 18, aliases: ["soda", "bebida"] },
      { answerText: "Botanas", points: 14, aliases: ["papas", "snacks"] },
      { answerText: "Arroz", points: 9, aliases: ["arrocito"] },
      { answerText: "Gelatina", points: 9, aliases: ["postre", "gelatinas"] }
    ]
  },
  {
    questionText: "Algo que compras en la tiendita",
    category: "Mexico",
    difficulty: "easy",
    answers: [
      { answerText: "Refresco", points: 27, aliases: ["soda", "bebida"] },
      { answerText: "Papas", points: 22, aliases: ["sabritas", "frituras"] },
      { answerText: "Pan dulce", points: 16, aliases: ["pan", "concha"] },
      { answerText: "Dulces", points: 14, aliases: ["caramelos", "chicles"] },
      { answerText: "Tortillas", points: 12, aliases: ["tortilla"] },
      { answerText: "Leche", points: 9, aliases: ["litro de leche"] }
    ]
  },
  {
    questionText: "Algo que se pierde dentro de la casa",
    category: "Casa",
    difficulty: "easy",
    answers: [
      { answerText: "Llaves", points: 34, aliases: ["las llaves", "llavero"] },
      { answerText: "Celular", points: 24, aliases: ["telefono", "movil"] },
      { answerText: "Control remoto", points: 17, aliases: ["control", "remote"] },
      { answerText: "Cartera", points: 11, aliases: ["monedero", "billetera"] },
      { answerText: "Lentes", points: 8, aliases: ["anteojos", "gafas"] },
      { answerText: "Cargador", points: 6, aliases: ["cable", "cargador del celular"] }
    ]
  },
  {
    questionText: "Algo que haces cuando llegas al trabajo",
    category: "Trabajo",
    difficulty: "easy",
    answers: [
      { answerText: "Saludar", points: 25, aliases: ["decir hola", "saludar companeros"] },
      { answerText: "Prender computadora", points: 24, aliases: ["encender compu", "abrir laptop"] },
      { answerText: "Tomar cafe", points: 18, aliases: ["cafe", "preparar cafe"] },
      { answerText: "Checar correo", points: 15, aliases: ["ver emails", "correo"] },
      { answerText: "Acomodarse", points: 10, aliases: ["sentarse", "instalarse"] },
      { answerText: "Registrar entrada", points: 8, aliases: ["checar entrada", "marcar entrada"] }
    ]
  },
  {
    questionText: "Algo que hay en un refrigerador",
    category: "Casa",
    difficulty: "easy",
    answers: [
      { answerText: "Leche", points: 27, aliases: ["carton de leche"] },
      { answerText: "Huevos", points: 22, aliases: ["huevo"] },
      { answerText: "Agua", points: 17, aliases: ["botella de agua"] },
      { answerText: "Verduras", points: 14, aliases: ["vegetales"] },
      { answerText: "Queso", points: 11, aliases: ["quesito"] },
      { answerText: "Salsa", points: 9, aliases: ["salsita"] }
    ]
  },
  {
    questionText: "Algo que haces en una fila larga",
    category: "Rutina diaria",
    difficulty: "easy",
    answers: [
      { answerText: "Ver el celular", points: 33, aliases: ["usar telefono", "revisar celular"] },
      { answerText: "Platicar", points: 20, aliases: ["hablar", "conversar"] },
      { answerText: "Quejarse", points: 15, aliases: ["renegar", "molestarse"] },
      { answerText: "Escuchar musica", points: 13, aliases: ["musica", "audifonos"] },
      { answerText: "Avanzar lento", points: 10, aliases: ["caminar", "moverse"] },
      { answerText: "Revisar la hora", points: 9, aliases: ["ver hora", "checar reloj"] }
    ]
  },
  {
    questionText: "Algo que pones en una tortilla",
    category: "Comida",
    difficulty: "easy",
    answers: [
      { answerText: "Carne", points: 26, aliases: ["bistec", "asada"] },
      { answerText: "Queso", points: 20, aliases: ["quesillo", "queso fresco"] },
      { answerText: "Salsa", points: 18, aliases: ["salsita"] },
      { answerText: "Frijoles", points: 14, aliases: ["frijolitos"] },
      { answerText: "Aguacate", points: 12, aliases: ["guacamole"] },
      { answerText: "Arroz", points: 10, aliases: ["arrocito"] }
    ]
  },
  {
    questionText: "Algo que llevas a la playa",
    category: "Familia",
    difficulty: "easy",
    answers: [
      { answerText: "Toalla", points: 25, aliases: ["toallas"] },
      { answerText: "Bloqueador", points: 23, aliases: ["protector solar", "bronceador"] },
      { answerText: "Traje de bano", points: 18, aliases: ["short", "banador"] },
      { answerText: "Sandalias", points: 13, aliases: ["chanclas", "huaraches"] },
      { answerText: "Agua", points: 11, aliases: ["botellas de agua"] },
      { answerText: "Sombrilla", points: 10, aliases: ["parasol"] }
    ]
  },
  {
    questionText: "Algo que hace ruido en la manana",
    category: "Rutina diaria",
    difficulty: "easy",
    answers: [
      { answerText: "Alarma", points: 31, aliases: ["despertador"] },
      { answerText: "Camion", points: 19, aliases: ["bus", "transporte"] },
      { answerText: "Perros", points: 16, aliases: ["perro", "ladridos"] },
      { answerText: "Licuadora", points: 15, aliases: ["hacer licuado"] },
      { answerText: "Timbre", points: 10, aliases: ["campana", "puerta"] },
      { answerText: "Vecinos", points: 9, aliases: ["gente", "vecino"] }
    ]
  },
  {
    questionText: "Algo que se usa para limpiar",
    category: "Casa",
    difficulty: "easy",
    answers: [
      { answerText: "Escoba", points: 27, aliases: ["barrer", "escobita"] },
      { answerText: "Trapeador", points: 22, aliases: ["mapo", "mop"] },
      { answerText: "Jabon", points: 17, aliases: ["detergente"] },
      { answerText: "Cloro", points: 14, aliases: ["lejia"] },
      { answerText: "Trapo", points: 11, aliases: ["franela"] },
      { answerText: "Aspiradora", points: 9, aliases: ["aspirar"] }
    ]
  },
  {
    questionText: "Algo que haces en el recreo",
    category: "Escuela",
    difficulty: "easy",
    answers: [
      { answerText: "Comer", points: 29, aliases: ["lonchar", "desayunar"] },
      { answerText: "Jugar", points: 24, aliases: ["correr", "juegos"] },
      { answerText: "Platicar", points: 18, aliases: ["hablar"] },
      { answerText: "Comprar en cooperativa", points: 12, aliases: ["comprar", "tiendita"] },
      { answerText: "Ir al bano", points: 9, aliases: ["bano"] },
      { answerText: "Descansar", points: 8, aliases: ["sentarse"] }
    ]
  },
  {
    questionText: "Algo que se pone en una mesa para comer",
    category: "Casa",
    difficulty: "easy",
    answers: [
      { answerText: "Platos", points: 27, aliases: ["plato"] },
      { answerText: "Cubiertos", points: 22, aliases: ["tenedor", "cuchara"] },
      { answerText: "Vasos", points: 17, aliases: ["vaso"] },
      { answerText: "Servilletas", points: 13, aliases: ["servilleta"] },
      { answerText: "Salsa", points: 11, aliases: ["salsita"] },
      { answerText: "Tortillas", points: 10, aliases: ["tortilla"] }
    ]
  },
  {
    questionText: "Algo que haces cuando llueve",
    category: "Rutina diaria",
    difficulty: "easy",
    answers: [
      { answerText: "Usar paraguas", points: 28, aliases: ["paraguas", "sombrilla"] },
      { answerText: "Correr", points: 20, aliases: ["apurarme"] },
      { answerText: "Quedarse en casa", points: 18, aliases: ["no salir"] },
      { answerText: "Cerrar ventanas", points: 13, aliases: ["cerrar ventana"] },
      { answerText: "Ponerse chamarra", points: 11, aliases: ["abrigo", "sueter"] },
      { answerText: "Cuidar zapatos", points: 10, aliases: ["no mojarse"] }
    ]
  },
  {
    questionText: "Algo que comes con salsa",
    category: "Comida",
    difficulty: "easy",
    answers: [
      { answerText: "Tacos", points: 31, aliases: ["taco"] },
      { answerText: "Totopos", points: 19, aliases: ["nachos"] },
      { answerText: "Huevos", points: 16, aliases: ["huevo"] },
      { answerText: "Quesadillas", points: 14, aliases: ["quesadilla"] },
      { answerText: "Carne", points: 11, aliases: ["bistec"] },
      { answerText: "Tamales", points: 9, aliases: ["tamal"] }
    ]
  },
  {
    questionText: "Algo que se hace en una junta",
    category: "Trabajo",
    difficulty: "medium",
    answers: [
      { answerText: "Hablar", points: 25, aliases: ["platicar", "exponer"] },
      { answerText: "Tomar notas", points: 21, aliases: ["apuntar", "notas"] },
      { answerText: "Presentar avances", points: 18, aliases: ["presentacion"] },
      { answerText: "Hacer preguntas", points: 14, aliases: ["preguntar"] },
      { answerText: "Revisar pendientes", points: 12, aliases: ["pendientes"] },
      { answerText: "Acordar tareas", points: 10, aliases: ["asignar tareas"] }
    ]
  },
  {
    questionText: "Algo que guardas en el coche",
    category: "Familia",
    difficulty: "medium",
    answers: [
      { answerText: "Papeles", points: 24, aliases: ["documentos", "tarjeta"] },
      { answerText: "Agua", points: 20, aliases: ["botella"] },
      { answerText: "Herramientas", points: 18, aliases: ["gato", "llave"] },
      { answerText: "Lentes", points: 13, aliases: ["gafas"] },
      { answerText: "Bolsas", points: 13, aliases: ["bolsa"] },
      { answerText: "Cargador", points: 12, aliases: ["cable"] }
    ]
  },
  {
    questionText: "Algo que compras para una carne asada",
    category: "Comida",
    difficulty: "easy",
    answers: [
      { answerText: "Carne", points: 32, aliases: ["asada", "bistec"] },
      { answerText: "Tortillas", points: 18, aliases: ["tortilla"] },
      { answerText: "Salsa", points: 15, aliases: ["salsita"] },
      { answerText: "Carbon", points: 13, aliases: ["carbonsito"] },
      { answerText: "Cebollas", points: 11, aliases: ["cebolla"] },
      { answerText: "Refrescos", points: 11, aliases: ["sodas", "bebidas"] }
    ]
  },
  {
    questionText: "Algo que haces los domingos",
    category: "Familia",
    difficulty: "easy",
    answers: [
      { answerText: "Descansar", points: 27, aliases: ["dormir", "reposar"] },
      { answerText: "Ir con la familia", points: 21, aliases: ["visitar familia"] },
      { answerText: "Comer fuera", points: 17, aliases: ["salir a comer"] },
      { answerText: "Lavar ropa", points: 13, aliases: ["lavanderia"] },
      { answerText: "Ver television", points: 12, aliases: ["peliculas", "series"] },
      { answerText: "Ir al mercado", points: 10, aliases: ["compras"] }
    ]
  },
  {
    questionText: "Algo que pides en una taqueria",
    category: "Comida",
    difficulty: "easy",
    answers: [
      { answerText: "Tacos al pastor", points: 28, aliases: ["pastor"] },
      { answerText: "Tacos de asada", points: 21, aliases: ["asada"] },
      { answerText: "Agua fresca", points: 16, aliases: ["agua", "bebida"] },
      { answerText: "Quesadilla", points: 13, aliases: ["quesadillas"] },
      { answerText: "Salsa extra", points: 12, aliases: ["salsa"] },
      { answerText: "Cebollitas", points: 10, aliases: ["cebolla"] }
    ]
  },
  {
    questionText: "Algo que revisas antes de salir de casa",
    category: "Rutina diaria",
    difficulty: "easy",
    answers: [
      { answerText: "Llaves", points: 29, aliases: ["llavero"] },
      { answerText: "Celular", points: 24, aliases: ["telefono"] },
      { answerText: "Cartera", points: 17, aliases: ["billetera"] },
      { answerText: "Luces apagadas", points: 12, aliases: ["apagar luces"] },
      { answerText: "Puerta cerrada", points: 10, aliases: ["cerrar puerta"] },
      { answerText: "Gas", points: 8, aliases: ["estufa", "llave de gas"] }
    ]
  },
  {
    questionText: "Algo que se usa en clase de matematicas",
    category: "Escuela",
    difficulty: "easy",
    answers: [
      { answerText: "Calculadora", points: 27, aliases: ["calcu"] },
      { answerText: "Lapiz", points: 22, aliases: ["lapices"] },
      { answerText: "Cuaderno", points: 18, aliases: ["libreta"] },
      { answerText: "Regla", points: 13, aliases: ["escuadra"] },
      { answerText: "Compas", points: 11, aliases: ["compas escolar"] },
      { answerText: "Libro", points: 9, aliases: ["texto"] }
    ]
  },
  {
    questionText: "Algo que huele rico en la cocina",
    category: "Comida",
    difficulty: "easy",
    answers: [
      { answerText: "Cafe", points: 27, aliases: ["cafecito"] },
      { answerText: "Pan", points: 21, aliases: ["pan dulce"] },
      { answerText: "Carne asada", points: 17, aliases: ["asada"] },
      { answerText: "Sopa", points: 13, aliases: ["caldo"] },
      { answerText: "Tortillas", points: 12, aliases: ["tortilla"] },
      { answerText: "Galletas", points: 10, aliases: ["galletas horneadas"] }
    ]
  },
  {
    questionText: "Algo que haces en una posada",
    category: "Fiestas",
    difficulty: "easy",
    answers: [
      { answerText: "Romper pinata", points: 29, aliases: ["pinata"] },
      { answerText: "Cantar", points: 21, aliases: ["villancicos"] },
      { answerText: "Comer", points: 17, aliases: ["cenar"] },
      { answerText: "Tomar ponche", points: 14, aliases: ["ponche"] },
      { answerText: "Pedir dulces", points: 10, aliases: ["aguinaldo"] },
      { answerText: "Convivir", points: 9, aliases: ["platicar"] }
    ]
  },
  {
    questionText: "Algo que hay en una oficina",
    category: "Trabajo",
    difficulty: "easy",
    answers: [
      { answerText: "Computadoras", points: 28, aliases: ["compus", "laptops"] },
      { answerText: "Escritorios", points: 20, aliases: ["mesas"] },
      { answerText: "Sillas", points: 17, aliases: ["silla"] },
      { answerText: "Impresora", points: 13, aliases: ["printer"] },
      { answerText: "Cafe", points: 12, aliases: ["cafetera"] },
      { answerText: "Papeles", points: 10, aliases: ["documentos"] }
    ]
  },
  {
    questionText: "Algo que se olvida en un viaje",
    category: "Familia",
    difficulty: "medium",
    answers: [
      { answerText: "Cargador", points: 26, aliases: ["cable", "cargador celular"] },
      { answerText: "Cepillo de dientes", points: 21, aliases: ["cepillo"] },
      { answerText: "Ropa interior", points: 17, aliases: ["ropa"] },
      { answerText: "Identificacion", points: 13, aliases: ["id", "credencial"] },
      { answerText: "Medicinas", points: 12, aliases: ["medicamentos"] },
      { answerText: "Bloqueador", points: 11, aliases: ["protector solar"] }
    ]
  },
  {
    questionText: "Algo que haces cuando hace mucho calor",
    category: "Rutina diaria",
    difficulty: "easy",
    answers: [
      { answerText: "Tomar agua", points: 27, aliases: ["beber agua"] },
      { answerText: "Prender ventilador", points: 21, aliases: ["ventilador", "abanico"] },
      { answerText: "Usar ropa ligera", points: 16, aliases: ["short", "playera"] },
      { answerText: "Baniarse", points: 14, aliases: ["ducharse"] },
      { answerText: "Comprar nieve", points: 12, aliases: ["helado"] },
      { answerText: "Buscar sombra", points: 10, aliases: ["sombra"] }
    ]
  },
  {
    questionText: "Algo que se comparte en familia",
    category: "Familia",
    difficulty: "easy",
    answers: [
      { answerText: "Comida", points: 29, aliases: ["cena", "almuerzo"] },
      { answerText: "Historias", points: 18, aliases: ["anecdotas"] },
      { answerText: "Tiempo", points: 17, aliases: ["convivencia"] },
      { answerText: "Fotos", points: 13, aliases: ["recuerdos"] },
      { answerText: "Juegos", points: 12, aliases: ["jugar"] },
      { answerText: "Gastos", points: 11, aliases: ["cuentas"] }
    ]
  },
  {
    questionText: "Algo que revisa un maestro",
    category: "Escuela",
    difficulty: "easy",
    answers: [
      { answerText: "Tarea", points: 30, aliases: ["deberes"] },
      { answerText: "Examen", points: 20, aliases: ["prueba"] },
      { answerText: "Cuaderno", points: 17, aliases: ["libreta"] },
      { answerText: "Lista de asistencia", points: 13, aliases: ["asistencia", "lista"] },
      { answerText: "Proyecto", points: 11, aliases: ["trabajo"] },
      { answerText: "Uniforme", points: 9, aliases: ["ropa escolar"] }
    ]
  },
  {
    questionText: "Algo que hay en una celebracion de cumpleanos",
    category: "Fiestas",
    difficulty: "easy",
    answers: [
      { answerText: "Pastel", points: 30, aliases: ["cake", "torta"] },
      { answerText: "Velas", points: 20, aliases: ["vela"] },
      { answerText: "Regalos", points: 17, aliases: ["presentes"] },
      { answerText: "Globos", points: 13, aliases: ["globo"] },
      { answerText: "Musica", points: 11, aliases: ["canciones"] },
      { answerText: "Comida", points: 9, aliases: ["botana"] }
    ]
  }
];

async function main() {
  const email = process.env.SEED_HOST_EMAIL ?? "host@100mexas.local";
  const password = process.env.SEED_HOST_PASSWORD ?? "ChangeMe123!";
  const passwordHash = await bcrypt.hash(password, 12);

  const host = await prisma.user.upsert({
    where: { email },
    update: {
      displayName: "Host Demo",
      passwordHash
    },
    create: {
      email,
      displayName: "Host Demo",
      passwordHash,
      role: "HOST"
    }
  });

  await prisma.questionBank.deleteMany({
    where: {
      title: "Demo Familiar 100 mexas"
    }
  });

  await prisma.questionBank.create({
    data: {
      title: "Demo Familiar 100 mexas",
      description: "Banco familiar original para probar partidas locales.",
      ownerId: host.id,
      questions: {
        create: questions.map((question, questionIndex) => ({
          questionText: question.questionText,
          normalizedQuestion: normalizeAnswer(question.questionText),
          category: question.category,
          difficulty: question.difficulty,
          sortOrder: questionIndex + 1,
          answers: {
            create: question.answers.map((answer, answerIndex) => ({
              answerText: answer.answerText,
              normalizedAnswer: normalizeAnswer(answer.answerText),
              points: answer.points,
              position: answerIndex + 1,
              aliases: answer.aliases
            }))
          }
        }))
      }
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
