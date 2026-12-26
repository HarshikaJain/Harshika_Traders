import { client } from '@/sanity/lib/client';

export const dynamic = 'force-dynamic';

export default async function PolicyPage() {
  const data = (await client.fetch(`*[_type == "policy"][0]`)) ?? {};

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Our Policies</h1>

      <h2 className="mt-6 font-bold">Shipping Policy</h2>
      <p>{data.shippingPolicy ?? 'Shipping policy details will be updated soon.'}</p>

      <h2 className="mt-6 font-bold">Terms &amp; Conditions</h2>
      <p>{data.termsAndConditions ?? 'Terms and conditions will be updated soon.'}</p>

      <div className="mt-10">
        <p>
          Contact: {data.contactEmail ?? 'Not available'} | {data.phoneNumber ?? 'Not available'}
        </p>
      </div>
    </div>
  );
}