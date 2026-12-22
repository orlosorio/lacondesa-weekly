import { Fragment } from "react";
import Image from "next/image";
import type { Block } from "@/content/journal";

function lines(text: string) {
  return text.split("\n").map((line, index) => (
    <Fragment key={index}>
      {index > 0 && <br />}
      {line}
    </Fragment>
  ));
}

export function ArticleBody({ body }: { body: Block[] }) {
  return body.map((block, index) => {
    if (typeof block === "object" && "heading" in block)
      return (
        <h2
          key={index}
          className="font-serif text-2xl font-semibold text-foreground mt-10 mb-4"
        >
          {block.heading}
        </h2>
      );
    if (typeof block === "object" && "quote" in block)
      return (
        <blockquote
          key={index}
          className="border-l-4 border-primary pl-5 my-8 italic text-foreground"
        >
          <p>{block.quote}</p>
        </blockquote>
      );
    if (typeof block === "object" && "alt" in block) {
      // Some older captions were saved without an accompanying photograph.
      if (!block.src) return null;
      return (
        <figure key={index} className="my-8">
          <Image
            src={block.src}
            alt={block.alt}
            width={900}
            height={500}
            className="rounded-lg w-full"
          />
          {block.caption && (
            <figcaption className="mt-2 text-center text-sm text-muted-foreground">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    }
    return (
      <p
        key={index}
        className="text-muted-foreground leading-relaxed mb-6 text-lg"
      >
        {typeof block === "string"
          ? lines(block)
          : block.map((span, i) => {
              if (typeof span === "string")
                return <Fragment key={i}>{lines(span)}</Fragment>;
              if ("bold" in span)
                return (
                  <strong key={i} className="text-foreground font-semibold">
                    {lines(span.bold)}
                  </strong>
                );
              return (
                <a
                  key={i}
                  href={span.href}
                  className="text-primary no-underline hover:underline"
                  target={span.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    span.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  {lines(span.text)}
                </a>
              );
            })}
      </p>
    );
  });
}
