# Тестовое задание

Выполнено тестовое задание: [Ссылка на задание](https://docs.google.com/document/d/1ge81p_Ex6L3nOvh9h4ctZXejEjgbYtquu7pY1KTryns/edit?tab=t.0)

На выполнение ушло **примерно 2 часа**. Проблем не было, все было сделано согласно заданию.

Для API был выбран fastify + swagger

Единственное изменение от первоначального ТЗ:
*   Добавлена **пагинация** для ответа от API Skinport, так как Swagger/браузер не может прогрузить слишком большие массивы данных за один раз.

---

## Схема базы данных

Файл полной схемы БД расположен по пути: `src/repositories/postgres/schema.sql`

### Таблица `users`
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    nickname TEXT UNIQUE NOT NULL,
    balance NUMERIC(10, 2) DEFAULT 0.00
);
```

### Таблица `products`
```sql
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT products_name_key UNIQUE (name)
);
```

### Таблица `purchases`
```sql
CREATE TABLE purchases (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    product_id INTEGER NOT NULL REFERENCES products(id),
    quantity INTEGER NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### Тестовые данные для наполнения
```sql
INSERT INTO users (email, nickname, balance)
VALUES
    ('testuser1@example.com', 'testuser1', 1000.00),
    ('testuser2@example.com', 'testuser2', 500.50);

INSERT INTO products (name, price, stock_quantity)
VALUES
    ('AK-47 | Aquamarine Revenge (Battle-Scarred)', 18, 25),
    ('★ M9 Bayonet | Fade (Factory New)', 320, 5);
```

---
## Сборка 

Для сборки можете использовать команду:
```bash
docker-compose up --build -d
```
или локально запустить сервер. 

Чтобы применить миграции, заготовлена команда:
```bash
# Для Docker
docker-compose exec app npm run db:init

# Для локального запуска
npm run db:init
```

## Описание API

*   `GET /items` — получение списка скинов с Skinport (с пагинацией `?page=...&limit=...`).
*   `POST /purchase` — создание транзакции (покупка предмета).
*   `GET /data/users` — получение всех пользователей из БД.
*   `GET /data/products` — получение всех продуктов из БД.
*   `GET /data/purchases` — получение всех покупок из БД.
   
Полная документация со схемами доступна по адресу: `http://localhost:3000/documentation`