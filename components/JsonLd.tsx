/**
 * JsonLd — Injects JSON-LD structured data into the page <head>.
 * Usage: <JsonLd data={schemaObject} id="unique-id" />
 */
export default function JsonLd({
  data,
  id,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
  id: string;
}) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
