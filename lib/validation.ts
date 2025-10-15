import { z } from "zod"

export const MenuItemSchema = z.object({
  nama: z.string().min(1),
  deskripsi: z.string().optional().default(""),
  harga: z.number().nonnegative(),
  kategori: z.enum(["makanan", "minuman", "lainnya"]),
  gambar: z.string().url().optional().or(z.literal("")).optional(),
})

export const ReservasiSchema = z.object({
  nama: z.string().min(1),
  email: z.string().email(),
  telepon: z.string().min(6),
  tanggal: z.string().min(1), // simpan string ISO/DATE sesuai kolom
  waktu: z.string().min(1), // simpan string HH:mm
  jumlah_orang: z.number().int().positive(),
  catatan: z.string().optional().default(""),
})

export const reservasiUpdateSchema = ReservasiSchema.partial()

export const SaranSchema = z.object({
  nama: z.string().optional().default(""),
  email: z.string().email().optional().or(z.literal("")).optional(),
  pesan: z.string().min(1),
})

export const ContactSchema = z.object({
  nama: z.string().min(1),
  email: z.string().email(),
  subjek: z.string().min(1),
  pesan: z.string().min(1),
})
