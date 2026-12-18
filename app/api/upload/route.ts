import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { getUser, isAdmin, isStaff } from "@/lib/auth";

const IMAGES = ["image/png", "image/jpeg", "image/gif", "image/webp"];
const DOCS = [
  "application/pdf",
  "application/zip",
  "application/x-zip-compressed",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/x-hwp",
  "application/haansofthwp",
  "application/vnd.hancom.hwp",
  "application/vnd.hancom.hwpx",
  "application/octet-stream",
  "text/plain",
  "text/csv",
];

export async function POST(request: Request): Promise<NextResponse> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "파일 저장소가 설정되지 않았습니다." }, { status: 503 });
  }
  const body = (await request.json()) as HandleUploadBody;
  try {
    const json = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (_pathname, clientPayload) => {
        const user = await getUser();
        const kind = clientPayload ?? "";
        if (kind === "inquiry") {
          // 문의 첨부: 비로그인 허용, 용량·형식 제한
          return { allowedContentTypes: [...IMAGES, ...DOCS], maximumSizeInBytes: 10 * 1024 * 1024, addRandomSuffix: true };
        }
        if (kind === "member") {
          if (!isAdmin(user)) throw new Error("권한이 없습니다.");
          return { allowedContentTypes: IMAGES, maximumSizeInBytes: 10 * 1024 * 1024, addRandomSuffix: true };
        }
        if (kind === "post") {
          if (!isStaff(user)) throw new Error("권한이 없습니다.");
          return { allowedContentTypes: [...IMAGES, ...DOCS], maximumSizeInBytes: 20 * 1024 * 1024, addRandomSuffix: true };
        }
        throw new Error("잘못된 요청입니다.");
      },
      onUploadCompleted: async () => {},
    });
    return NextResponse.json(json);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
