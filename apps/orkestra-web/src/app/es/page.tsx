// /src/app/es/page.tsx → redirige a la home en español (la landing ES)
import { redirect } from 'next/navigation';

export default function EsRedirect() {
  redirect('/');
}
export const dynamic = 'force-static';