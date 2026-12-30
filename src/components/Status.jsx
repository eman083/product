export function Loading() {
  return <p className="py-10 text-center">Loading...</p>;
}

export function ErrorMessage({ message }) {
  return <p className="py-10 text-center text-red-600">Error: {message}</p>;
}