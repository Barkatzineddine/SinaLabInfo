import { pageTitle } from '../content/siteInfo';

// Per-page <title> and meta description. React 19 hoists both tags into <head>.
export default function PageMeta({ title, description }) {
  return (
    <>
      <title>{pageTitle(title)}</title>
      {description && <meta name="description" content={description} />}
    </>
  );
}
