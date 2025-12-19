export const swaggerDocument = {
  openapi: '3.0.0',

  info: {
    title: 'Clinic API',
    version: '1.0.0',
    description: 'Backend API for clinics, doctors and medical services',
  },

  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Local server',
    },
  ],

  tags: [
    { name: 'Auth', description: 'Authentication & authorization' },
    { name: 'Clinics', description: 'Clinics management' },
    { name: 'Doctors', description: 'Doctors management' },
    { name: 'Services', description: 'Medical services' },
  ],

  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },

    schemas: {
      AuthResponse: {
        type: 'object',
        required: ['accessToken', 'refreshToken'],
        properties: {
          accessToken: {
            type: 'string',
            example: 'jwt-access-token',
          },
          refreshToken: {
            type: 'string',
            example: 'jwt-refresh-token',
          },
        },
      },

      Service: {
        type: 'object',
        required: ['id', 'name'],
        properties: {
          id: {
            type: 'string',
            example: 'uuid',
          },
          name: {
            type: 'string',
            example: 'Vertebrology',
          },
        },
      },

      Doctor: {
        type: 'object',
        required: ['id', 'firstName', 'lastName', 'email'],
        properties: {
          id: {
            type: 'string',
            example: 'uuid',
          },
          firstName: {
            type: 'string',
            example: 'John',
          },
          lastName: {
            type: 'string',
            example: 'Doe',
          },
          email: {
            type: 'string',
            example: 'john@example.com',
          },
          phone: {
            type: 'string',
            example: '+380...',
          },
        },
      },

      Clinic: {
        type: 'object',
        required: ['id', 'name', 'services'],
        properties: {
          id: {
            type: 'string',
            example: 'uuid',
          },
          name: {
            type: 'string',
            example: 'Kyiv General Clinic',
          },
          services: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/Service',
            },
          },
        },
      },
    },
  },

  security: [{ bearerAuth: [] }],

  paths: {
    '/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Register user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: {
                    type: 'string',
                    example: 'user@mail.com',
                  },
                  password: {
                    type: 'string',
                    example: '123456',
                  },
                },
              },
            },
          },
        },
        responses: {
          201: {
            description: 'User registered',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                },
              },
            },
          },
        },
      },
    },

    '/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Login',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: {
                    type: 'string',
                    example: 'user@mail.com',
                  },
                  password: {
                    type: 'string',
                    example: '123456',
                  },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: 'Tokens',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/AuthResponse',
                },
              },
            },
          },
        },
      },
    },

    '/clinics': {
      get: {
        tags: ['Clinics'],
        summary: 'Search clinics',
        responses: {
          200: {
            description: 'Clinics list',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Clinic',
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};


