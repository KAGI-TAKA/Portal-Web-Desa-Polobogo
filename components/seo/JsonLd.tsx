import React from "react";

type JsonLdProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: Record<string, any> | Array<Record<string, any>>;
};

/**
 * Komponen helper untuk menginjeksikan Schema.org Structured Data (JSON-LD)
 * secara aman ke dalam dokumen Next.js tanpa memengaruhi UI.
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
