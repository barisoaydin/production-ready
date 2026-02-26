# Production Ready API (Express + TypeScript + Prisma)

Bu proje aşağıdaki gereksinimleri içerir:

- JWT authentication
- Role-based authorization (`ADMIN` / `USER`)
- SQL ilişkisel tasarım (`User` -> `Post`, `User` -> `AuditLog`) — local demo için SQLite
- Middleware yapısı (auth, role, validation, pagination, error)
- Error handling (merkezi)
- Validation (`zod`)
- Pagination
- Logging (`morgan` + basit logger)
- `.env` config (`zod` ile doğrulama)
- MVC folder structure

## Kurulum

1. `.env.example` dosyasını `.env` olarak kopyala.
2. Paketleri kur:

```bash
npm install
```

3. Prisma client üret ve migration çalıştır:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Uygulamayı başlat:

```bash
npm run dev
```

## Endpoint Örnekleri

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/users/me` (auth)
- `GET /api/v1/users` (admin)
- `POST /api/v1/posts` (auth)
- `GET /api/v1/posts?page=1&limit=10` (auth)

## Frontend Demo

- Tarayıcıdan aç: `http://localhost:4000/`
- Bu ekranda register sadece normal kullanıcı (`USER`) oluşturur.
- User panel: `http://localhost:4000/`
- Admin panel: `http://localhost:4000/admin`
- Admin panelde login sonrası admin endpoint (`GET /api/v1/users`) test edilebilir.
