# Đông Sài Gòn — Website Ghế Công Thái Học

Website giới thiệu và tư vấn dòng ghế công thái học cao cấp của Nội Thất Đông Sài Gòn. Xây dựng bằng Next.js (App Router), song ngữ Việt/Anh, tối ưu SEO và hiệu năng, triển khai trên VPS Hostinger.

## Tech stack

- **Next.js 16** (App Router, React Server Components, TypeScript)
- **Tailwind CSS v4** — design tokens khai báo trong [src/app/globals.css](src/app/globals.css)
- **next-intl** — song ngữ `vi` (mặc định) / `en`, routing dạng `/vi/...`, `/en/...`
- **next-mdx-remote** + **gray-matter** — nội dung blog dạng MDX trong [content/blog](content/blog)
- **Nodemailer** — gửi email từ form tư vấn/báo giá qua Server Action
- **Phosphor Icons**, **Framer Motion** (nhẹ, dùng qua CSS animation utilities)

## Bắt đầu phát triển

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) — sẽ tự chuyển hướng đến `/vi` hoặc `/en` tùy ngôn ngữ trình duyệt.

### Biến môi trường

Sao chép `.env.example` thành `.env.local` và điền thông tin SMTP để form tư vấn gửi được email thật:

```bash
cp .env.example .env.local
```

Nếu không cấu hình SMTP, form vẫn hoạt động bình thường và log nội dung lead ra console server (hữu ích khi phát triển local).

## Cập nhật nội dung

Đây là các vị trí cần chỉnh sửa khi có tài sản thật (ảnh sản phẩm, nội dung, thương hiệu):

| Nội dung | File |
|---|---|
| Danh sách sản phẩm (58 sản phẩm thật), giá, thông số | [src/lib/products.ts](src/lib/products.ts) — đã lấy từ dsggroup.com.vn, ảnh thật trong `public/products/` |
| Văn bản giao diện (nav, footer, trang chủ, v.v.) | [messages/vi.json](messages/vi.json), [messages/en.json](messages/en.json) |
| Bài viết blog/kiến thức | [content/blog/vi](content/blog/vi), [content/blog/en](content/blog/en) — thêm file `.mdx` mới với frontmatter `title`, `description`, `date`, `minRead` |
| Màu sắc, font thương hiệu | CSS variables trong [src/app/globals.css](src/app/globals.css) — vẫn là bảng màu tạm, chưa theo brand guideline chính thức |
| Logo | Hiện đang dùng icon SVG nội tuyến trong [Header.tsx](src/components/layout/Header.tsx), [icon.tsx](src/app/icon.tsx), [apple-icon.tsx](src/app/apple-icon.tsx) — thay bằng logo thật khi có |
| Thông tin liên hệ (địa chỉ, hotline, email) | Namespace `Footer`/`Contact.showrooms` trong messages/*.json — đã cập nhật thông tin thật của DSGGROUP (3 showroom HCM/Bình Dương/Hà Nội) |

> **Lưu ý**: Sản phẩm, giá, thông số kỹ thuật, ảnh, địa chỉ showroom và thông tin liên hệ đã là **nội dung thật** lấy từ dsggroup.com.vn. Vẫn còn placeholder: testimonial khách hàng (mẫu minh họa), giờ mở cửa showroom (giả định), và bảng màu thương hiệu (tạm thời, chờ brand guideline chính thức nếu có).

## Kiểm thử trước khi bàn giao

```bash
npm run lint
npm run build
```

## Triển khai lên Hostinger VPS

Dự án dùng Next.js ở chế độ server (không phải static export) nên **cần gói VPS hoặc Cloud Hosting của Hostinger có hỗ trợ Node.js** (gói Shared Hosting thông thường không chạy được ứng dụng Node thường trực).

### Chuẩn bị VPS (một lần)

```bash
# Cài Node.js 20 LTS, PM2, Nginx, Certbot trên VPS (Ubuntu)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs nginx certbot python3-certbot-nginx
sudo npm install -g pm2

# Clone repo
git clone <your-github-repo-url> /var/www/dong-sai-gon-ergo
cd /var/www/dong-sai-gon-ergo
cp .env.example .env.local   # điền SMTP thật
npm ci
npm run build

# Chạy bằng PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup   # làm theo hướng dẫn để PM2 tự khởi động cùng VPS
```

### Cấu hình Nginx + SSL

1. Copy [deploy/nginx.conf.example](deploy/nginx.conf.example) vào `/etc/nginx/sites-available/noithatdongsaigon.vn`, sửa domain cho đúng.
2. `sudo ln -s /etc/nginx/sites-available/noithatdongsaigon.vn /etc/nginx/sites-enabled/`
3. `sudo nginx -t && sudo systemctl reload nginx`
4. `sudo certbot --nginx -d noithatdongsaigon.vn -d www.noithatdongsaigon.vn` để cấp SSL miễn phí.
5. Trỏ DNS record `A` của domain về IP VPS Hostinger.

### Triển khai tự động qua GitHub Actions

Workflow tại [.github/workflows/deploy.yml](.github/workflows/deploy.yml) tự động build và SSH deploy khi push vào nhánh `main`. Cần khai báo các secret sau trong GitHub repo (Settings → Secrets and variables → Actions):

| Secret | Mô tả |
|---|---|
| `VPS_HOST` | Địa chỉ IP hoặc domain của VPS |
| `VPS_USER` | Username SSH (vd. `root` hoặc user triển khai) |
| `VPS_SSH_KEY` | Private key SSH (dạng PEM) có quyền truy cập VPS |
| `VPS_PORT` | Cổng SSH (mặc định 22) |
| `VPS_APP_DIR` | Đường dẫn thư mục dự án trên VPS (vd. `/var/www/dong-sai-gon-ergo`) |

Sau khi cấu hình, mỗi lần push lên `main` sẽ tự động build, pull code mới trên VPS và `pm2 reload` — không downtime.

### Lưu ý về giới hạn tốc độ (rate limit) form

Form tư vấn dùng bộ đếm rate-limit lưu trong bộ nhớ (in-memory) của tiến trình Node — phù hợp khi chạy **1 instance PM2** (đã cấu hình mặc định trong `ecosystem.config.js`). Nếu sau này mở rộng sang nhiều instance/cluster mode, cần chuyển rate-limit sang một store dùng chung (Redis) để tránh mỗi instance đếm riêng.

## Cấu trúc thư mục chính

```
src/
  app/[locale]/        # Các trang theo route, mỗi route nhân đôi cho vi/en
  components/          # UI components theo domain (home, products, layout, blog, forms...)
  i18n/                # Cấu hình next-intl (routing, navigation, request config)
  lib/                 # Data access (products, blog), validation, email, style helpers
  actions/             # Server Actions (form tư vấn)
content/blog/{vi,en}/  # Bài viết blog dạng MDX
messages/{vi,en}.json  # Toàn bộ văn bản giao diện
deploy/                # Cấu hình mẫu Nginx
```
