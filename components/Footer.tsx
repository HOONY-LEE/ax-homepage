import Image from "next/image";
import { SITE } from "@/lib/boards";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="wrap flex flex-col gap-8 py-[clamp(40px,4.6vw,88px)] lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-0">
          <Image
            src="/img/logo-white.png"
            alt="지속가능연구소 AX경영전략연구소"
            width={1626}
            height={344}
            className="h-[42px] w-auto self-start lg:h-[clamp(48px,4.4vw,84px)] lg:self-auto"
          />
          <div className="lg:ml-[clamp(20px,2.1vw,40px)] lg:border-l lg:border-[#939393] lg:pl-[clamp(20px,2.4vw,46px)]">
            <address className="text-[14px] not-italic leading-[1.7] lg:text-[clamp(13px,1.02vw,19.5px)]">
              <p>{SITE.address}</p>
              <p>
                <a href={`tel:${SITE.tel}`} className="hover:underline">
                  {SITE.tel}
                </a>{" "}
                ({SITE.contactName})
              </p>
              <p>
                <a href={`mailto:${SITE.email}`} className="hover:underline">
                  {SITE.email}
                </a>{" "}
                ({SITE.contactName})
              </p>
            </address>
            <p className="mt-2 text-[13px] text-[#b2b2b2] lg:text-[clamp(12px,0.95vw,18px)]">
              ⓒ AX Management Strategy Institute. All Rights Reserved.
            </p>
          </div>
        </div>
        <div className="flex items-end justify-end gap-6 opacity-90 lg:gap-[clamp(20px,2vw,40px)]">
          <Image src="/img/footer-saeshin.png" alt="세신유나이티드" width={1105} height={137} className="h-[14px] w-auto lg:h-[clamp(14px,1.15vw,22px)]" />
          <Image src="/img/footer-career.png" alt="커리어플랫폼" width={969} height={295} className="h-[30px] w-auto lg:h-[clamp(30px,2.5vw,48px)]" />
        </div>
      </div>
    </footer>
  );
}
