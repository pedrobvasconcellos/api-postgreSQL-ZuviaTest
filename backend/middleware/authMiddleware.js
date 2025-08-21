import jwt from "jsonwebtoken";

export const requireAuth = (req, res, next) => {
	const authHeader = req.headers.authorization || "";
	const [scheme, token] = authHeader.split(" ");
	if (scheme !== "Bearer" || !token) {
		return res.status(401).json({ error: "Token ausente ou inválido" });
	}
	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET);
		req.userId = payload.id;
		return next();
	} catch (err) {
		return res.status(401).json({ error: "Token inválido ou expirado" });
	}
};

export default requireAuth;
