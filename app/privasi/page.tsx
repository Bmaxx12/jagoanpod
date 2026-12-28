import Legal from "@/components/Legal";
import { SUPPORT_EMAIL } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Kebijakan Privasi",
  description: "Draf kebijakan privasi Jagoanpod.",
  path: "/privasi/",
  noindex: true, // TODO: hapus setelah isinya final
});

export default function PrivasiPage() {
  return (
    <Legal
      title="Kebijakan Privasi"
      sections={[
        { h: "1. Data yang dicatat", points: ["Data akun, seperti email, dan riwayat top-up.", "Data pemakaian, seperti model, jumlah token, biaya, dan waktu."] },
        // TODO: konfirmasi
        { h: "2. Prompt & jawaban", points: ["Isi prompt dan jawaban tidak disimpan."] },
        { h: "3. Penggunaan data", points: ["Untuk menjalankan layanan, menghitung biaya pemakaian, dan memberi dukungan."] },
        { h: "4. Penyedia model", points: ["Request kamu diteruskan ke penyedia model AI yang kamu pilih."] },
        { h: "5. Hubungi kami", points: [`Pertanyaan soal privasi: ${SUPPORT_EMAIL}`] },
      ]}
    />
  );
}
