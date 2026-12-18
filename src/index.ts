import express from 'express';
import healthRoutes from './routes/health.routes.js';
import { errorHandler, notFoundHandler } from './middleware/error.middleware.js';
import router from './routes/index.js';
import { requestLogger } from './middleware/logger.middleware.js';



const app = express();
const port = process.env.PORT ?? 3000;

app.use(express.json());
app.use(requestLogger);
app.use('/health', healthRoutes);
app.use(router);


app.use(notFoundHandler);
app.use(errorHandler);


app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

export default app;