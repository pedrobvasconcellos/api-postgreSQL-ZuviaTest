import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { findUserByEmail, createUser, findUserById } from "../models/userModel.js";

export const register = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const existingUser = await findUserByEmail(email);
        if (existingUser) return res.status(400).json({ error: "Email já registrado" });

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await createUser(name, email, hashedPassword);

        res.json({ message: "Usuário registrado com sucesso", user: newUser });
    }
    catch(err){
        res.status(500).json({ error: "Erro no servidor" });
    }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
        const user = await findUserByEmail(email);
        if (!user) return res.status(400).json({ error: "Email não encontrado" });

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).json({ error: "Senha incorreta" });

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.json({ message: "Login bem-sucedido", token });
    }  catch (err) {
        res.status(500).json({ error: "Erro no servidor" });
    }
};

export const getMe = async (req, res) => {
	try {
		const user = await findUserById(req.userId);
		if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
		res.json({ user });
	} catch (err) {
		res.status(500).json({ error: "Erro no servidor" });
	}
};
