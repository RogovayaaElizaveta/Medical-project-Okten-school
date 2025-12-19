import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';

import { swaggerDocument } from './config/swagger';
import { errorMiddleware } from './middlewares/error.middleware';

import authRouter from './routes/auth.router';
import clinicRouter from './routes/clinic.router';
import doctorRouter from './routes/doctor.router';
import serviceRouter from './routes/service.router';

export const app = express();

/**
 * Global middlewares
 */
app.use(cors());
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

app.use(morgan('dev'));
app.use(express.json({ limit: '1mb' }));

/**
 * Routes
 */
app.use('/api/auth', authRouter);
app.use('/api/clinics', clinicRouter);
app.use('/api/doctors', doctorRouter);
app.use('/api/services', serviceRouter);

/**
 * Swagger
 */
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));


app.use(errorMiddleware);
