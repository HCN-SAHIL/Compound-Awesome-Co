import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
      <p className="guild-stamp">Workshop Route 404</p>
      <h1 className="font-comic text-5xl text-iron-900">This piece is not on the bench.</h1>
      <p className="text-iron-700">The page may have moved or the address may be incomplete.</p>
      <Link href="/" className="workshop-btn-primary">
        Return to the Workshop
      </Link>
    </section>
  );
}
