# HouseCafe API Documentation

Base URL: `https://your-domain.vercel.app/api`

## Endpoints

### 1. Menu API

#### GET /api/menu
Mengambil semua item menu atau filter berdasarkan kategori.

**Query Parameters:**
- `kategori` (optional): `all` | `makanan` | `minuman` | `lainnya` (default: `all`)

**Example Request:**
\`\`\`bash
# Get all menu items
curl https://your-domain.vercel.app/api/menu

# Get only minuman
curl "https://your-domain.vercel.app/api/menu?kategori=minuman"

# Get only makanan
curl "https://your-domain.vercel.app/api/menu?kategori=makanan"
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nama": "Espresso",
      "kategori": "minuman",
      "harga": 25000,
      "deskripsi": "Strong and bold espresso shot",
      "gambar": "/placeholder.svg",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "count": 1
}
\`\`\`

> Catatan: API otomatis memakai Supabase jika variabel `NEXT_PUBLIC_SUPABASE_URL` dan `SUPABASE_ANON_KEY` tersedia. Jika tidak, API akan mencoba memakai Postgres via `POSTGRES_URL`.

---

### 2. Reservasi API

#### GET /api/reservasi
Mengambil semua data reservasi.

**Example Request:**
\`\`\`bash
curl https://your-domain.vercel.app/api/reservasi
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nama": "John Doe",
      "email": "john@example.com",
      "telepon": "081234567890",
      "tanggal": "2024-01-15",
      "jam": "19:00",
      "jumlah_orang": 4,
      "catatan": "Window seat please",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "count": 1
}
\`\`\`

#### POST /api/reservasi
Membuat reservasi baru.

**Request Body:**
\`\`\`json
{
  "nama": "John Doe",
  "email": "john@example.com",
  "telepon": "081234567890",
  "tanggal": "2024-01-15",
  "jam": "19:00",
  "jumlah_orang": 4,
  "catatan": "Window seat please"
}
\`\`\`

**Example Request:**
\`\`\`bash
curl -X POST https://your-domain.vercel.app/api/reservasi \
  -H "Content-Type: application/json" \
  -d '{
    "nama": "John Doe",
    "email": "john@example.com",
    "telepon": "081234567890",
    "tanggal": "2024-01-15",
    "jam": "19:00",
    "jumlah_orang": 4,
    "catatan": "Window seat please"
  }'
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Reservasi berhasil dibuat!",
  "data": {
    "id": 1,
    "nama": "John Doe",
    "email": "john@example.com",
    "telepon": "081234567890",
    "tanggal": "2024-01-15",
    "jam": "19:00",
    "jumlah_orang": 4,
    "catatan": "Window seat please",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
\`\`\`

---

### 3. Saran API

#### GET /api/saran
Mengambil semua saran dari pelanggan.

**Example Request:**
\`\`\`bash
curl https://your-domain.vercel.app/api/saran
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nama": "Jane Smith",
      "email": "jane@example.com",
      "pesan": "Great coffee! Please add more vegan options.",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "count": 1
}
\`\`\`

#### POST /api/saran
Mengirim saran baru.

**Request Body:**
\`\`\`json
{
  "nama": "Jane Smith",
  "email": "jane@example.com",
  "pesan": "Great coffee! Please add more vegan options."
}
\`\`\`

**Example Request:**
\`\`\`bash
curl -X POST https://your-domain.vercel.app/api/saran \
  -H "Content-Type: application/json" \
  -d '{
    "nama": "Jane Smith",
    "email": "jane@example.com",
    "pesan": "Great coffee! Please add more vegan options."
  }'
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Terima kasih atas saran Anda!",
  "data": {
    "id": 1,
    "nama": "Jane Smith",
    "email": "jane@example.com",
    "pesan": "Great coffee! Please add more vegan options.",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
\`\`\`

---

### 4. Contact API

#### GET /api/contact
Mengambil semua pesan contact.

**Example Request:**
\`\`\`bash
curl https://your-domain.vercel.app/api/contact
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nama": "Bob Wilson",
      "email": "bob@example.com",
      "pesan": "What are your opening hours?",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "count": 1
}
\`\`\`

#### POST /api/contact
Mengirim pesan contact baru.

**Request Body:**
\`\`\`json
{
  "nama": "Bob Wilson",
  "email": "bob@example.com",
  "pesan": "What are your opening hours?"
}
\`\`\`

**Example Request:**
\`\`\`bash
curl -X POST https://your-domain.vercel.app/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "nama": "Bob Wilson",
    "email": "bob@example.com",
    "pesan": "What are your opening hours?"
  }'
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Pesan Anda telah terkirim!",
  "data": {
    "id": 1,
    "nama": "Bob Wilson",
    "email": "bob@example.com",
    "pesan": "What are your opening hours?",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
\`\`\`

---

## Error Responses

Semua endpoint dapat mengembalikan error response dengan format:

\`\`\`json
{
  "success": false,
  "error": "Error message here"
}
\`\`\`

**Common HTTP Status Codes:**
- `200` - Success
- `400` - Bad Request (data tidak lengkap atau tidak valid)
- `500` - Internal Server Error
- `503` - Service Unavailable (database belum terhubung)

---

## Testing dengan Postman

1. **Import Collection**: Buat collection baru di Postman
2. **Set Base URL**: Gunakan URL deployment Anda
3. **Test GET Endpoints**: Cukup panggil URL tanpa body
4. **Test POST Endpoints**: 
   - Set method ke POST
   - Pilih Body → raw → JSON
   - Masukkan JSON request body
   - Klik Send

**Contoh Postman Collection:**

\`\`\`json
{
  "info": {
    "name": "HouseCafe API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get All Menu",
      "request": {
        "method": "GET",
        "url": "{{base_url}}/api/menu"
      }
    },
    {
      "name": "Get Menu by Category",
      "request": {
        "method": "GET",
        "url": "{{base_url}}/api/menu?kategori=minuman"
      }
    },
    {
      "name": "Create Reservation",
      "request": {
        "method": "POST",
        "url": "{{base_url}}/api/reservasi",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"nama\": \"Test User\",\n  \"email\": \"test@example.com\",\n  \"telepon\": \"081234567890\",\n  \"tanggal\": \"2024-01-15\",\n  \"jam\": \"19:00\",\n  \"jumlah_orang\": 2,\n  \"catatan\": \"Test reservation\"\n}"
        }
      }
    }
  ]
}
