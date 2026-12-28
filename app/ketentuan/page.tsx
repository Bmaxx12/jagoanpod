import Legal from "@/components/Legal";
import { MAX_TOPUP_IDR, MIN_TOPUP_IDR, SUPPORT_EMAIL } from "@/lib/config";
import { formatRupiah } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Ketentuan Layanan",
  description: "Draf ketentuan layanan Jagoanpod.",
  path: "/ketentuan/",
  noindex: true, // TODO: hapus setelah isinya final
});

export default function KetentuanPage() {
  return (
    <Legal
      title="Ketentuan Layanan"
      sections={[
        { h: "1. Layanan", points: ["Jagoanpod menyediakan akses API ke berbagai model AI dengan sistem prabayar.", "Daftar model dan harga bisa berubah."] },
        { h: "2. Akun & API key", points: ["Kamu bertanggung jawab menjaga kerahasiaan API key kamu.", "Pemakaian lewat API key kamu dipotong dari saldo kamu."] },
        {
          h: "3. Saldo & pembayaran",
          points: [
            `Top-up lewat QRIS, minimal ${formatRupiah(MIN_TOPUP_IDR)} dan maksimal ${formatRupiah(MAX_TOPUP_IDR)} per top-up.`,
            // TODO: konfirmasi
            "Saldo yang sudah masuk tidak bisa diuangkan kembali.",
            "Kalau saldo habis, request ditolak sampai kamu top-up lagi.",
          ],
        },
        { h: "4. Penggunaan yang dilarang", points: ["Mengirim spam.", "Membuat atau menyebarkan konten ilegal.", "Melakukan penipuan."] },
        { h: "5. Penonaktifan akun", points: ["Akun bisa dinonaktifkan kalau melanggar ketentuan ini."] },
        { h: "6. Hubungi kami", points: [`Pertanyaan soal ketentuan: ${SUPPORT_EMAIL}`] },
      ]}
    />
  );
}
