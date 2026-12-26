import { NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';

const PRODUCT_TYPES = [
  'product',
  'accessory',
  'bluetooth',
  'laptop',
  'tv',
  'ac',
  'cooler',
  'watch',
];

const SEARCH_QUERY = `*[
  _type in $types && (
    title match $q ||
    name match $q ||
    brand match $q ||
    category match $q ||
    type match $q
  )
] | order(_createdAt desc)[0...24] {
  _id,
  _type,
  "title": coalesce(title, name),
  brand,
  category,
  type,
  slug,
  images,
  variants,
  price
}`;

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const raw = (searchParams.get('q') || '').trim();

  if (!raw) {
    return NextResponse.json({ results: [] });
  }

  const pattern = `*${raw.replace(/[*?"\\]/g, '')}*`;

  try {
    const results = await client.fetch(
      SEARCH_QUERY,
      { types: PRODUCT_TYPES, q: pattern },
      { cache: 'no-store' }
    );
    return NextResponse.json({ results });
  } catch (err) {
    console.error('Search error:', err);
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}