import { createClient } from 'next-sanity';

export const client = createClient({
  projectId: "jcpsiivn", 
  dataset: "production",
  apiVersion: "2024-03-11",
  useCdn: false, 
});