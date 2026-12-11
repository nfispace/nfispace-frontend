import DOMPurify from 'isomorphic-dompurify'

/**
 * HTML from the backend (NFT descriptions, banners, policy pages) is rendered as markup.
 * Strip scripts, event handlers and javascript: URLs before it reaches the DOM.
 */
export const sanitizeHtml = (html: string | undefined | null): string =>
    html ? DOMPurify.sanitize(html, { ADD_ATTR: ['target'] }) : ''
