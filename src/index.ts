import Fastify from "fastify";
import { ProcessRoutes } from "./routes/process.routes";
import { ProcessService } from "./services/ProcessService.service";

const app = Fastify({ logger: true });

const processService = new ProcessService()

app.get("/health", async () => ({ status: "ok" }));


app.register(ProcessRoutes, { processService })



app.listen({ port: 3000 }).then(() => {
  console.log("Listening on :3000");
});


