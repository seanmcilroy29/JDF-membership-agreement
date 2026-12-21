import React from 'react';
import Link from '@docusaurus/Link';

// Links inside page content open in a new tab, so the reader keeps their place.
// Links to another part of the same page (#anchor) stay in the same tab.
export default function MDXA(props) {
  const href = props.href || '';
  if (href.startsWith('#')) return <Link {...props} />;
  return <Link {...props} target="_blank" rel="noopener noreferrer" />;
}
