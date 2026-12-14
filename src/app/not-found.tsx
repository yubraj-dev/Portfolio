import Link from "next/link";
import { IconlyIcon } from "@/components/ui/IconlyIcon";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral text-on-surface flex items-center justify-center px-[16px]">
      <div className="max-w-[440px] text-center space-y-[16px]">
        <span className="inline-flex items-center rounded-[8px] bg-surface px-[12px] py-[6px] text-label-sm text-primary">
          404 — Not found
        </span>
        <h1 className="text-headline-lg text-primary">
          This route does not exist
        </h1>
        <p className="text-body-md text-secondary">
          The requested page could not be found or has been moved.
        </p>
        <div className="pt-[16px]">
          <Link
            href="/"
            className="inline-flex items-center gap-[6px] h-[40px] px-[16px] py-[8px] rounded-[0px] bg-primary text-neutral text-label-md hover:bg-accent transition-colors duration-150"
          >
            <IconlyIcon name="arrow-right" size={16} className="rotate-180" />
            <span>Return home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
