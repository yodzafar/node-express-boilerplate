import { Express } from 'express';
import { OpenAPIV3 } from 'openapi-types';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { HOST } from '../shared/constants';
import { userPaths } from './paths/user.path';
import { userSchemas } from './schemas/user.schema';

const swaggerDefinition: OpenAPIV3.Document = {
  openapi: '3.0.0',
  info: {
    title: 'Example Node Service API',
    version: '1.0.0',
    description: 'Auto-generated Swagger documentation',
  },
  servers: [
    {
      url: HOST,
    },
  ],
  paths: {
    ...userPaths,
  },
  components: {
    schemas: {
      ...userSchemas,
    },
  },
};

export const swaggerSpec = swaggerJSDoc({
  definition: swaggerDefinition,
  apis: [],
});

export const setupSwagger = (app: Express) => {
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
