import { OpenAPIV3 } from 'openapi-types';

export const userSchemas: OpenAPIV3.ComponentsObject['schemas'] = {
  UserCreateDto: {
    type: 'object',
    required: ['username', 'password'],
    properties: {
      username: { type: 'string', example: 'johndoe' },
      password: { type: 'string', example: 'P@ssw0rd123' },
    },
    additionalProperties: false,
  },
  UserResponse: {
    type: 'object',
    required: ['id', 'username', 'createdAt'],
    properties: {
      id: { type: 'integer', example: 1 },
      username: { type: 'string', example: 'johndoe' },
      createdAt: {
        type: 'string',
        format: 'date-time',
        example: '2024-03-20T10:30:00.000Z',
      },
    },
    additionalProperties: false,
  },
};
