import { Fragment } from "react";

function renderInlineCodeAndItalic(text: string) {
  const tokens = text.split(/(`[^`]+`|\*[^*\n]+\*)/g);
  return tokens.map((token, index) => {
    if (!token) return null;
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={index}
          className="font-mono text-[0.88em] bg-excel-code-bg text-excel-green-dark px-1.5 py-0.5 rounded-sm border border-excel-border break-words"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      return (
        <em key={index} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <Fragment key={index}>{token}</Fragment>;
  });
}

/**
 * Rendu sobre du texte pédagogique avec prise en charge de **gras**, `code` et *italique* (y compris imbriqués).
 */
export default function RichText({ text }: { text: string }) {
  const tokens = text.split(/(\*\*[\s\S]+?\*\*)/g);

  return (
    <>
      {tokens.map((token, index) => {
        if (!token) return null;

        if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
          return (
            <strong key={index} className="font-semibold text-excel-text">
              {renderInlineCodeAndItalic(token.slice(2, -2))}
            </strong>
          );
        }

        return (
          <Fragment key={index}>{renderInlineCodeAndItalic(token)}</Fragment>
        );
      })}
    </>
  );
}
