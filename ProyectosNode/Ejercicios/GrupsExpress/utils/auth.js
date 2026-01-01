import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

const secreto = process.env.JWT_SECRET || "secretoNode"

const generarToken = (login, rol) => {
	return jwt.sign(
		{ login: login, rol: rol },
		secreto,
		{ expiresIn: "2 hours" }
	)
}

const validarToken = (token) => {
	try {
		const resultado = jwt.verify(token, secreto)
		return resultado
	} catch (e) {
		return undefined
	}
}

const protegerRuta = (rol) => {
	return (req, res, next) => {
		const token = req.headers['authorization']

		if (token && token.startsWith("Bearer ")) {
			token = token.slice(7)
		}

		const resultado = validarToken(token)

		if (resultado && (rol === "" || rol === resultado.rol)) {
			next()
		} else {
			res.status(401).json({ ok: false, error: "Usuario no autorizado" })
		}
	}
}

export { generarToken, validarToken, protegerRuta }
