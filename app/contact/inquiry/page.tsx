import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";
import { SITE } from "@/lib/boards";

export const metadata: Metadata = { title: "문의하기" };

function Terms() {
  const H = ({ children }: { children: React.ReactNode }) => <p className="mt-3 font-semibold text-[#222] first:mt-0">{children}</p>;
  return (
    <>
      <H>제1조 개인정보 수집에 대한 동의</H>
      <p>AX경영전략연구소(지속가능연구소, 이하 ‘연구소’)는 문의 접수 및 답변을 위해 아래와 같이 개인정보를 수집·이용합니다. 하단의 동의 항목을 체크하면 개인정보 수집 및 이용에 동의한 것으로 봅니다.</p>
      <H>제2조 수집 항목 및 이용 목적</H>
      <p>- 필수 항목: 이름, 연락처, 이메일, 문의 내용<br />- 선택 항목: 소속/직책, 첨부파일<br />- 이용 목적: 문의 내용 확인, 답변 및 상담을 위한 연락</p>
      <H>제3조 보유 및 이용 기간</H>
      <p>수집된 개인정보는 문의 처리 완료 후 1년간 보관하며, 보유 기간 경과 또는 정보주체의 삭제 요청 시 지체 없이 파기합니다.</p>
      <H>제4조 동의를 거부할 권리</H>
      <p>이용자는 개인정보 수집 및 이용에 대한 동의를 거부할 수 있습니다. 다만 필수 항목 수집에 동의하지 않을 경우 문의 접수가 제한됩니다.</p>
      <H>제5조 개인정보 관련 문의</H>
      <p>{SITE.address} / {SITE.tel} / {SITE.email} ({SITE.contactName})</p>
    </>
  );
}

export default function InquiryPage() {
  return (
    <div className="wrap-narrow pb-[clamp(64px,7.5vw,144px)]">
      <div className="page-head">
        <p className="eyebrow">Contact</p>
        <h1 className="sec-title mt-1">문의하기</h1>
        <p className="mt-3 text-[15.5px] font-light text-body lg:text-[clamp(15.5px,1.15vw,21px)]">연구 협력, 컨설팅, 교육 등 궁금하신 내용을 남겨 주시면 확인 후 연락드리겠습니다.</p>
      </div>
      <div className="mx-auto max-w-[920px]">
        <InquiryForm terms={<Terms />} />
      </div>
    </div>
  );
}
