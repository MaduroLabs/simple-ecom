# Candy Cal FE

Frontend nội bộ cho hệ thống quản trị & vận hành bán hàng (MyCandy), xây dựng với React + TypeScript + Vite.

> Internal Use Only — không public trừ khi có chỉ định.

## Yêu cầu

- Node.js 20+ (khuyến nghị Node 22)
- pnpm `12.16.1` (được pin ở root `package.json`)

## Cài đặt & chạy local

```bash
# chạy từ repository root
pnpm install

# chạy dev
pnpm dev:web
```

Vite chạy ở cổng được cấu hình bởi ứng dụng, mặc định là `http://localhost:8386`.

## Cấu hình môi trường

Dự án dùng biến môi trường dạng `VITE_*` (Vite). Tham khảo file mẫu:

- `.env.example` (safe template)
- `.env` (local, untracked)

Các biến thường dùng:

- `VITE_BACKEND_URL`: base URL API backend. Có thể khai báo nhiều URL trong cùng 1 chuỗi, phân tách bằng dấu phẩy, ví dụ `https://api-primary.example.com,https://api-secondary.example.com`
- `VITE_WEB_SOCKET_URL`: URL socket server
- `VITE_ENV`: `development` | `staging` | `production`
- `VITE_CLOUDINARY_*`: cấu hình upload ảnh (tuỳ môi trường)

## Scripts

```bash
pnpm --filter @secom/web run dev      # dev
pnpm build:web                         # typecheck + build
pnpm --filter @secom/web run preview   # preview build
pnpm lint                              # eslint
pnpm --filter @secom/web run routes    # generate TanStack Router tree
```

## Cấu trúc thư mục (rút gọn)

```text
src/
  components/        UI theo domain (incomes, storage, logs, user, ...)
  constants/         Hằng số (navs, rules, status, tags)
  hooks/             Hooks nghiệp vụ & gọi API
  routes/            Routes + layouts (TanStack Router)
  store/             Zustand stores
  utils/             Helpers chung
```

## Stack chính

- React 18, TypeScript, Vite
- Mantine UI
- TanStack Router, TanStack Query
- Zustand
- Axios
- date-fns / dayjs, socket.io-client
- TailwindCSS (utilities)

## Build output

- Build artifact nằm ở `dist/`.
- Deployment is intentionally not configured in this repository migration.

## Changelog

Xem `CHANGELOG.md`.

## Maintainer

- @dncmaduro
