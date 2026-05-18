import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Divider } from "@/components/ui/Divider";

export const metadata: Metadata = {
  title: "About — Thắng Yến",
  description: "Thắng Yến - Chuyên hàng thời trang.",
};

export default function AboutPage() {
  return (
    <PageWrapper className="py-12 max-w-2xl">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h1 className="text-[13px] font-medium tracking-widest uppercase">
            About
          </h1>
          <Divider />
        </div>

        <div className="space-y-6 text-[14px] leading-relaxed text-text-muted">
          <p>
            Thắng Yến — chuyên hàng thời trang chất lượng, giá hợp lý.
            Mỗi sản phẩm được chọn lọc kỹ càng với tiêu chí thoáng mát,
            bền đẹp và dễ phối đồ trong cuộc sống hàng ngày.
          </p>
          <p>
            Chúng tôi luôn cập nhật các mẫu mới theo xu hướng,
            phù hợp với phong cách trẻ trung, năng động của người Việt.
          </p>
          <p>
            Việt Nam. Giao hàng toàn quốc.
          </p>
        </div>

        <Divider />

        <div className="flex flex-col gap-3">
          <p className="text-[11px] font-medium tracking-widest uppercase text-text-muted">
            Liên hệ
          </p>
          <a
            href="mailto:hello@thangyenfashion.vn"
            className="text-[14px] text-text-primary hover:text-text-muted transition-colors duration-200"
          >
            hello@thangyenfashion.vn
          </a>
        </div>
      </div>
    </PageWrapper>
  );
}
