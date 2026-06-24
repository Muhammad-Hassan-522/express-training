import express from "express";
import type { Request, Response } from "express";

const app = express();
const PORT = 5000;

app.use(express.json());

type User = {
    id: number,
    name: string,
    gender: 'male' | 'female'
};

const users: User[] = [
    {id: 1, name: "Hassan", gender: "male"},
    {id: 2, name: "Abdullah", gender: "male"},
    {id: 3, name: "Ayesha", gender: "female"},
];


app.get("/users", (req: Request, res: Response) => {
    res.json({users});
});

app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});