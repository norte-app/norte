type ProductAccordionsProps = {
  description: string;
  materials: string;
};

function AccordionMark() {
  return (
    <>
      <span className="text-secondary text-base font-semibold leading-none group-open:hidden">
        +
      </span>
      <span className="text-secondary hidden text-base font-semibold leading-none group-open:inline">
        −
      </span>
    </>
  );
}

export function ProductAccordions({
  description,
  materials,
}: ProductAccordionsProps) {
  return (
    <div className="border-surface-muted mt-10 border-t">
      <details className="border-surface-muted group border-b" open>
        <summary className="text-ink flex cursor-pointer list-none items-center justify-between py-4 text-[14px] font-semibold [&::-webkit-details-marker]:hidden">
          Descripción
          <AccordionMark />
        </summary>
        <p className="text-ink pb-4 text-[14px] leading-relaxed">
          {description}
        </p>
      </details>
      <details className="border-surface-muted group border-b">
        <summary className="text-ink flex cursor-pointer list-none items-center justify-between py-4 text-[14px] font-semibold [&::-webkit-details-marker]:hidden">
          Materiales y cuidados
          <AccordionMark />
        </summary>
        <p className="text-ink pb-4 text-[14px] leading-relaxed">{materials}</p>
      </details>
    </div>
  );
}
