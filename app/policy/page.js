import { client } from '@/sanity/lib/client'; // Adjust path to your sanity client

export default async function PolicyPage() {
  const data = await client.fetch(`*[_type == "policy"][0]`);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Our Policies</h1>
      
      <h2 className="mt-6 font-bold">Shipping Policy</h2>
      <p>{data.shippingPolicy}</p>
      
      <h2 className="mt-6 font-bold">Terms & Conditions</h2>
      <p>{data.termsAndConditions}</p>
      
      <div className="mt-10">
        <p>Contact: {data.contactEmail} | {data.phoneNumber}</p>
      </div>
    </div>
  );
}