export const userSchema = {
    type: 'object',
    properties: {
        id: { type: 'number' },
        email: { type: 'string', format: 'email' },
        nickname: { type: 'string' },
        balance: { type: 'number' }
    }
};
