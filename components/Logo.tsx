import Image from "next/image";

/** Logo light/dark mengikuti class `dark`, jadi tidak perlu JavaScript. Keduanya kecil, jadi langsung dimuat supaya logo tidak telat muncul. */
export default function Logo() {
  return (
    <>
      <Image src="/brand/jagoanpod-logo-sm.png" width={457} height={96} loading="eager" alt="Jagoanpod" className="h-7 w-auto sm:h-8 dark:hidden" />
      <Image src="/brand/jagoanpod-logo-light-sm.png" width={457} height={96} loading="eager" alt="Jagoanpod" className="hidden h-7 w-auto sm:h-8 dark:block" />
    </>
  );
}
