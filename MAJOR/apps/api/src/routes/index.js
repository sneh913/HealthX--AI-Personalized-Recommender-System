import { Router } from 'express';
import healthCheck from './health-check.js';
import integratedAiRouter from './integrated-ai.js';
import predictDiseaseRouter from './predict-disease.js';
import authRouter from './auth.js';

const router = Router();

export default () => {
    router.get('/health', healthCheck);
    router.use('/auth', authRouter);
    router.use('/integrated-ai', integratedAiRouter);
    router.use('/predict-disease', predictDiseaseRouter);

    return router;
};