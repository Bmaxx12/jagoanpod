import Image from "next/image";

/** Logo light/dark mengikuti class `dark`, jadi tidak perlu JavaScript. */
export default function Logo() {
  return (
    <>
      <Image src="/brand/jagoanpod-logo.png" width={1005} height={211} alt="Jagoanpod" className="h-7 w-auto sm:h-8 dark:hidden" />
      <Image src="/brand/jagoanpod-logo-light.png" width={1005} height={211} alt="Jagoanpod" className="hidden h-7 w-auto sm:h-8 dark:block" />
    </>
  );
}
