import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Limpiar datos existentes
  await prisma.todo.deleteMany();

  // Crear 5 tareas de ejemplo
  const todos = [
    {
      title: 'Revisar el diseño del dashboard',
      description: 'Verificar que los componentes del dashboard estén alineados con el mockup de Figma y hacer ajustes necesarios.',
      completed: true,
    },
    {
      title: 'Implementar autenticación JWT',
      description: 'Agregar endpoints de login y registro con tokens JWT. Incluir refresh tokens.',
      completed: false,
    },
    {
      title: 'Escribir documentación de la API',
      description: 'Documentar todos los endpoints usando Swagger/OpenAPI. Incluir ejemplos de request y response.',
      completed: false,
    },
    {
      title: 'Configurar CI/CD en GitHub Actions',
      description: 'Crear workflow para ejecutar tests, lint y deploy automático a staging.',
      completed: true,
    },
    {
      title: 'Optimizar consultas de base de datos',
      description: 'Revisar queries lentas usando EXPLAIN y agregar índices donde sea necesario.',
      completed: false,
    },
  ];

  for (const todo of todos) {
    await prisma.todo.create({ data: todo });
  }

  console.log('Seed completado: 5 tareas creadas');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
