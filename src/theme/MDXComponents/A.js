import React from 'react';
import Link from '@docusaurus/Link';

// Links inside page content open in a new tab, so the reader keeps their place.
// Links to another part of the same page (#anchor) stay in the same tab.
// External links get an arrow (see custom.css) and a title that says where they go.
export default function MDXA(props) {
  const href = props.href || '';
  if (href.startsWith('#')) return <Link {...props} />;
  const external = /^https?:/.test(href);
  return (
    <Link
      {...props}
      target="_blank"
      rel="noopener noreferrer"
      title={props.title || (external ? 'External site, opens in a new tab' : 'Opens in a new tab')}
    />
  );
}
