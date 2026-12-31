import type { Metadata } from "next";
import { Suspense } from "react";
import { DeductionSearch, DeductionSearchFromUrl } from "@/components/tools/deduction-search";
import { Container, PageHeader } from "@/components/ui/page-header";
import { DEDUCTION_GROUPS } from "@/lib/rules/iwuf-2024/deductions";

export const metadata: Metadata = { title: "Deduction Codes", description: "Search wushu taolu panel A deduction codes by number or keyword." };

export default function DeductionsPage() {
  return (
    <Container className="max-w-2xl">
      <PageHeader title="Deduction Codes" />
      <Suspense fallback={<DeductionSearch groups={DEDUCTION_GROUPS} />}>
        <DeductionSearchFromUrl groups={DEDUCTION_GROUPS} />
      </Suspense>
    </Container>
  );
}
