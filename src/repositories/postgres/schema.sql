CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    nickname TEXT NOT NULL,
    balance NUMERIC(10, 2) DEFAULT 0.00
);

CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS purchases (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    product_id INTEGER NOT NULL REFERENCES products(id),
    quantity INTEGER NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (email, nickname, balance)
VALUES
    ('testuser1@example.com', 'testuser1', 1000.00),
    ('testuser2@example.com', 'testuser2', 500.50)
ON CONFLICT (email) DO NOTHING; 

INSERT INTO products (name, price, stock_quantity)
VALUES
    ('AK-47 | Aquamarine Revenge (Battle-Scarred)', 18, 25),
    ('★ M9 Bayonet | Fade (Factory New)', 320, 5)
    ON CONFLICT (name) DO NOTHING; 
