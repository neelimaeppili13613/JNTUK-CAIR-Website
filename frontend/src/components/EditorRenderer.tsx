import type { OutputData } from "@editorjs/editorjs";

interface Props {
  data: OutputData;
}

export default function EditorRenderer({ data }: Props) {
  if (!data?.blocks?.length) return null;

  return (
    <div className="editor-renderer space-y-4">
      {data.blocks.map((block, i) => (
        <Block key={block.id || i} type={block.type} data={block.data} />
      ))}
    </div>
  );
}

function Block({ type, data }: { type: string; data: any }) {
  switch (type) {
    case "paragraph":
      return (
        <p
          className="text-base leading-relaxed text-slate-700"
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
      );

    case "header": {
      const Tag = `h${data.level}` as any;

      const sizes: Record<number, string> = {
        1: "text-4xl font-bold",
        2: "text-3xl font-bold",
        3: "text-2xl font-semibold",
        4: "text-xl font-semibold",
        5: "text-lg font-medium",
      };

      return (
        <Tag
          className={`${sizes[data.level] || "text-xl font-semibold"} text-[#0f172a]`}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />
      );
    }

    case "list": {
      const ListTag = data.style === "ordered" ? "ol" : "ul";

      const listClass =
        data.style === "ordered"
          ? "list-decimal pl-6 space-y-1"
          : "list-disc pl-6 space-y-1";

      const renderItems = (items: any[]) =>
        items.map((item: any, j: number) => {
          const text = typeof item === "string" ? item : item.content;
          const children =
            typeof item === "object" && item.items?.length ? item.items : [];

          return (
            <li key={j} className="text-slate-700">
              <span dangerouslySetInnerHTML={{ __html: text }} />
              {children.length > 0 && (
                <ListTag className={listClass}>
                  {renderItems(children)}
                </ListTag>
              )}
            </li>
          );
        });

      return <ListTag className={listClass}>{renderItems(data.items)}</ListTag>;
    }

    case "checklist":
      return (
        <div className="space-y-2">
          {data.items.map((item: any, j: number) => (
            <label key={j} className="flex items-start gap-2 text-slate-700">
              <input
                type="checkbox"
                checked={item.checked}
                readOnly
                className="mt-1 rounded border-slate-300"
              />
              <span dangerouslySetInnerHTML={{ __html: item.text }} />
            </label>
          ))}
        </div>
      );

    case "quote":
      return (
        <blockquote className="border-l-4 border-[#d4a853] pl-4 py-2 bg-[#d4a853]/5 rounded-r-lg">
          <p
            className="text-lg italic text-[#0f172a]"
            dangerouslySetInnerHTML={{ __html: data.text }}
          />
          {data.caption && (
            <cite className="text-sm text-slate-500 mt-2 block not-italic">
              — {data.caption}
            </cite>
          )}
        </blockquote>
      );

    case "delimiter":
      return <hr className="border-t border-slate-200 my-6" />;

    case "code":
      return (
        <pre className="bg-[#0f172a] text-white rounded-lg p-4 overflow-x-auto">
          <code className="text-sm font-mono">{data.code}</code>
        </pre>
      );

    case "table": {
      const rows: string[][] = data.content || [];
      const withHeadings = data.withHeadings;

      return (
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-sm text-left">
            {withHeadings && rows.length > 0 && (
              <thead className="bg-slate-50 border-b">
                <tr>
                  {rows[0].map((cell: string, c: number) => (
                    <th
                      key={c}
                      className="px-4 py-3 font-medium text-slate-700"
                      dangerouslySetInnerHTML={{ __html: cell }}
                    />
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {rows
                .slice(withHeadings ? 1 : 0)
                .map((row: string[], r: number) => (
                  <tr key={r} className="border-b last:border-0">
                    {row.map((cell: string, c: number) => (
                      <td
                        key={c}
                        className="px-4 py-3 text-slate-600"
                        dangerouslySetInnerHTML={{ __html: cell }}
                      />
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      );
    }

    case "warning":
      return (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="font-semibold text-amber-800 mb-1">{data.title}</p>
          <p className="text-amber-700 text-sm">{data.message}</p>
        </div>
      );

    // ✅ IMAGE (PROPER SUPPORT)
    case "image": {
      const isStretched = data.stretched;
      const hasBackground = data.withBackground;

      let containerClass = "my-6 flex justify-center";
      let imgClass = "rounded-xl shadow-md max-w-full md:max-w-2xl";

      if (isStretched) {
        containerClass = "my-6 w-full";
        imgClass = "w-full";
      }

      if (hasBackground) {
        containerClass += " bg-slate-100 p-4 rounded-xl";
      }

      return (
        <div className={containerClass}>
          <img
            src={data.file?.url}
            alt={data.caption || ""}
            className={imgClass}
          />
          {data.caption && (
            <p className="text-sm text-slate-500 mt-2 text-center w-full">
              {data.caption}
            </p>
          )}
        </div>
      );
    }

    case "raw":
      return <div dangerouslySetInnerHTML={{ __html: data.html }} />;

    default:
      return null;
  }
}