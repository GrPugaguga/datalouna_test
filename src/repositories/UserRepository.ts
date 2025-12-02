import sql from './postgres';
import { User } from '../entities/User';

export class UserRepository {
    
    async getAll(): Promise<User[] | undefined> {
        const users = await sql<User[]>`
            SELECT id, email, nickname, balance FROM users
        `;
        users.forEach(user => {
            if (typeof user.balance === 'string') {
                user.balance = parseFloat(user.balance);
            }
        });

        return users;
    }

    async findById(id: number): Promise<User | undefined> {
        const [user] = await sql<User[]>`
            SELECT id, email, nickname, balance FROM users WHERE id = ${id}
        `;
        if (user && typeof user.balance === 'string') {
            user.balance = parseFloat(user.balance);
        }

        return user;
    }

    async updateBalance(id: number, newBalance: number): Promise<User | undefined> {
        const [user] = await sql<User[]>`
            UPDATE users SET balance = ${newBalance} WHERE id = ${id}
            RETURNING id, email, nickname, balance
        `;
        if (user && typeof user.balance === 'string') {
            user.balance = parseFloat(user.balance);
        }

        return user;
    }
}
