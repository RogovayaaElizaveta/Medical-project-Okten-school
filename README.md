# 🏥 Clinic API

Backend API для сайту клініки.

Проєкт реалізований відповідно до технічного завдання та з урахуванням типових зауважень до студентських робіт.

---

## 📌 Опис проєкту

API дозволяє:
- реєструватись, авторизуватись та відновлювати пароль
- керувати клініками, лікарями та медичними послугами
- виконувати пошук, фільтрацію та сортування
- працювати з ролями користувачів
- використовувати Swagger для документації API

---

## 🚀 Реалізована функціональність

### 🔐 Авторизація
- Реєстрація користувача
- Логін (JWT access + refresh)
- Оновлення access token
- Logout
- Відновлення пароля через email

### 🏥 Клініки
- Створення клінік (ADMIN)
- Пошук по частині назви
- Фільтрація по лікарях та послугах
- Сортування по назві
- Повертається повна інформація (клініки, лікарі, послуги)

### 👨‍⚕️ Лікарі
- Пошук по імені, прізвищу, телефону, email
- Сортування по імені або прізвищу
- Лікар може працювати в кількох клініках і надавати кілька послуг

### 🩺 Послуги
- Пошук по частині назви
- Сортування по назві

---

## 🧠 Бізнес-логіка

- Одна клініка містить багато лікарів
- Один лікар може працювати в кількох клініках
- Лікар може надавати одну або більше послуг
- Клініка автоматично відображає перелік доступних послуг

---

## 🛠 Технології

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL (Neon)
- JWT (access / refresh)
- Joi
- Swagger (OpenAPI 3.0)
- Nodemailer

---

## 📂 Структура проєкту



src/
├─ controllers/
├─ services/
├─ repositories/
├─ routes/
├─ middlewares/
├─ validators/
├─ modules/
│ └─ dto/
├─ utils/
├─ enum/
├─ config/
├─ types/
├─ app.ts
└─ server.ts

## ⚙️ Встановлення
npm install

Створення та застосування міграцій
npx prisma migrate dev
Генерація Prisma Client
(виконується автоматично, але можна вручну)
npx prisma generate


Встановлення залежностей
npm install

Налаштування середовища
cp .env.example .env
Заповніть змінні у .env.


Міграції та Prisma Client
npx prisma migrate dev
npx prisma generate



Запуск сервера
npm run dev



## Database dump

The database dump is located in the `dump/` directory.

To restore the database:

```bash
psql "postgresql://USER:PASSWORD@HOST:PORT/DATABASE" < dump/clinic_db.sql
DATABASE_URL='postgresql://neondb_owner:npg_yIvJhBY0R6jc@ep-sweet-resonance-aga1mbo9-pooler.c-2.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'

### 1. Клонування репозиторію
```bash
git clone https://github.com/your-username/clinic-api.git
cd clinic-api


Swagger документація
Swagger доступний за адресою:
http://localhost:3000/api/docs



Database dump
Дамп бази даних знаходиться у директорії dump/.


Base API URL: http://localhost:3000/api
