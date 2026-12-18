import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-[clamp(90px,12vw,200px)] text-center">
      <p className="text-[64px] font-bold leading-none text-sky">404</p>
      <h1 className="mt-4 text-[24px] font-bold">페이지를 찾을 수 없습니다</h1>
      <p className="mt-2 text-[15.5px] font-light text-body">주소가 변경되었거나 삭제된 페이지입니다.</p>
      <Link href="/" className="btn btn-navy mt-8">홈으로 이동</Link>
    </div>
  );
}
