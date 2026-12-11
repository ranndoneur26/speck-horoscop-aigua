import React from 'react';

/**
 * Wraps every standalone occurrence of "Badu" (case-insensitive) in a bold <strong> element.
 */
export function formatBaduBold(text: string, boldClassName = 'font-bold'): React.ReactNode {
    const parts = text.split(/(\bBadu\b)/gi);
    return parts.map((part, index) =>
        /^badu$/i.test(part) ? (
            <strong key={index} className={boldClassName}>
                {part}
            </strong>
        ) : (
            <React.Fragment key={index}>{part}</React.Fragment>
        )
    );
}
