import express, { Express, Request, Response } from 'express'
import { readFile } from 'fs/promises';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import { db } from './config/connectionDB.js';
import { resolvers } from './graphql/resolvers.js';
import { userRouter } from './routes/index.js';

const app: Express = express();

process.loadEnvFile();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/*
app.use("/api/auth", authRouter.router)
*/

let typeDefs = await readFile('./src/graphql/Schema.graphql', 'utf-8')

const apolloServer = new ApolloServer({
    typeDefs,
    resolvers
})

await apolloServer.start();

app.use('/graphql', expressMiddleware(apolloServer));
app.use("/api/users", userRouter.router);
app.get("/", (req: Request, res: Response) => {
    res.send('Hello, world');
})

db.then(() => 
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`)
    })
);