import { redirect } from "next/navigation";

export default async function QRCodeHome({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();

  for (const [name, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      for (const item of value) query.append(name, item);
    } else if (value !== undefined) {
      query.append(name, value);
    }
  }

  const queryString = query.toString();
  redirect(queryString ? `/?${queryString}` : "/");
}
