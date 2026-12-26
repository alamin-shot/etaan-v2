import { PreviewPrice } from "./PreviewPrice";
import { problemText } from "@/lib/admin/problem-text";
import type { ChangePreviewProps } from "@/types/components/pages/admin-product-change-parts";

// Every product with its old and new price, and the ones that stay as they are.
export function ChangePreview({ preview, t }: ChangePreviewProps) {
  const p = t.preview;
  const { items, skipped } = preview;
  return (
    <div className="flex flex-col gap-4 text-sm">
      {items.length ? (
        <table className="w-full">
          <caption className="sr-only">{p.caption}</caption>
          <thead className="border-b border-border text-start text-fg-muted">
            <tr>
              <th scope="col" className="py-2 text-start font-medium">
                {p.product}
              </th>
              <th scope="col" className="py-2 text-end font-medium">
                {p.was}
              </th>
              <th scope="col" className="py-2 text-end font-medium">
                {p.now}
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-border align-top">
                <td className="py-2 pe-3">{item.name}</td>
                <td className="py-2 text-end">
                  <PreviewPrice prices={item.was} />
                </td>
                <td className="py-2 ps-3 text-end font-semibold">
                  <PreviewPrice prices={item.now} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>{p.none}</p>
      )}
      {skipped.length ? (
        <div>
          <p className="font-medium">{t.skippedTitle}</p>
          <ul className="list-disc ps-5">
            {skipped.map(({ id, name, code }) => (
              <li key={id}>
                {name}: {problemText({ code }, t.codes, t.codes.other)}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
