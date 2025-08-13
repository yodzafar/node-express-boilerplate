import { OpenAPIV3 } from 'openapi-types';

export const userPaths: OpenAPIV3.PathsObject = {
  '/users': {
    post: {
      summary: 'Create user',
      tags: ['Users'],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/UserCreateDto' },
          },
        },
      },
      responses: {
        '201': {
          description: 'User created',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserResponse' },
            },
          },
        },
        '400': { description: 'Validation error' },
        '409': { description: 'User already exists' },
      },
    },
  },

  '/users/{id}': {
    get: {
      summary: 'Get user by id',
      tags: ['Users'],
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'integer', minimum: 1 },
          description: 'User ID',
        },
      ],
      responses: {
        '200': {
          description: 'User found',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserResponse' },
            },
          },
        },
        '404': { description: 'User not found' },
      },
    },
  },
};
