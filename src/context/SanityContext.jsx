import React, { createContext, useContext, useEffect, useState } from 'react';
import { client } from '../lib/sanity';

const SanityContext = createContext({
  data: null,
  loading: true,
  error: null,
});

export const SanityProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const query = `{
      "companyProfile": *[_type == "companyProfile"][0]{
        ...,
        "companyProfileFile": companyProfileFile{
          ...,
          asset->{
            _id,
            url,
            originalFilename,
            size,
            mimeType
          }
        }
      },
      "hero": *[_type == "hero"][0],
      "about": *[_type == "about"][0],
      "services": *[_type == "service"] | order(order asc),
      "products": *[_type == "product"] | order(order asc),
      "industries": *[_type == "industry"] | order(order asc),
      "partners": *[_type == "partner"] | order(order asc),
      "testimonials": *[_type == "testimonial"] | order(order asc),
      "ctaBanner": *[_type == "ctaBanner"][0],
      "sectionHeaders": *[_type == "sectionHeader"]
    }`;

    client
      .fetch(query)
      .then((res) => {
        if (isMounted) {
          setData(res);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to fetch data from Sanity:', err);
        if (isMounted) {
          setError(err);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <SanityContext.Provider value={{ data, loading, error }}>
      {children}
    </SanityContext.Provider>
  );
};

export const useSanity = () => useContext(SanityContext);
export default SanityContext;
