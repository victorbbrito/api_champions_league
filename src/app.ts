import express, { json, Request, Response } from "express";

function createApp(){
    const app = express();

    app.use(json());

    app.get("/", (req: Request, res: Response) => {
        res.send("Hello, World!");
    });

    return app;
}

export default createApp;

