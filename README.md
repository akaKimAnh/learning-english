# Kim Anh Learning English

Ứng dụng web cá nhân giúp Kim Anh quản lý bản thân và học tiếng Anh đi làm trong 6 tháng.

## Tính năng

- Lộ trình tiếng Anh 24 tuần, mỗi tuần 7 ngày học.
- Video YouTube theo từng tuần học.
- Bài tập viết, luyện speaking và chấm điểm transcript.
- Result Card với 4 tiêu chí: ngữ pháp, từ vựng, mẫu câu và độ trôi chảy.
- Phân tích lỗi Original / Correction và đọc đoạn mẫu bằng SpeechSynthesis API.
- Ghi chú, transcript, điểm, XP, streak và tiến độ lưu trong LocalStorage.
- Bottom navigation responsive: Tổng quan, Lộ trình, Thói quen và Tập trung.

## Công nghệ

- React + Vite
- Tailwind CSS
- React Player
- Lucide React
- Firebase adapter tùy chọn
- GitHub Actions và GitHub Pages

## Chạy trên máy

```bash
npm install
npm run dev
```

Trên Windows nếu PowerShell chặn `npm.ps1`, dùng:

```bash
npm.cmd install
npm.cmd run dev
```

Mở địa chỉ Vite hiển thị trong terminal, thường là `http://localhost:5173/`.

## Build production

```bash
npm run build
```

## Deploy GitHub Pages

Workflow nằm tại `.github/workflows/deploy.yml` và tự động chạy khi push lên `main` hoặc `master`.

Trong repository GitHub, mở:

**Settings → Pages → Source → GitHub Actions**

Sau khi workflow chạy thành công, ứng dụng sẽ có địa chỉ:

`https://akaKimAnh.github.io/learning-english/`

## Bảo mật biến môi trường

Không commit các file sau:

- `.env`
- `.env.local`
- API token
- Private key
- Dữ liệu cá nhân

Các file `.env*` đã được thêm vào `.gitignore`, ngoại trừ `.env.example`.

Nếu cần Firebase, tạo Secrets trong GitHub repository với các tên:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Firebase Web API key thường không phải private secret, nhưng vẫn không nên hard-code thông tin ngoài cấu hình cần thiết. Không đưa Firebase Admin SDK key hoặc service-account JSON lên frontend.
