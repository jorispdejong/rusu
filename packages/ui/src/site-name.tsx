interface SiteNameProps {
  name: string;
  url: string;
}

export const SiteName = ({ name, url }: SiteNameProps) => (
  <script
    type='application/ld+json'
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name, url: `${url}/` }),
    }}
  />
);
