import db from '../../../../config/db.js';
import jwt from 'jsonwebtoken';

export default async function UserViewController(request, response) {
  const token = request.cookies.token;

  if (!token) {
    return response.status(401).send('Acesso negado. Token não encontrado.');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const result = await db.query('SELECT * FROM users');

    return response.render('users', {
      header: 'Aula 07 - V de Views, SSR e SSG',
      user: decoded,
      usersList: result.rows,
    });

  } catch (error) {
    console.error('Erro ao buscar usuários ou verificar token:', error);
    return response.status(500).send('Erro no servidor');
  }
};
