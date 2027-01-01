import { content } from "../lib/content";
import Button from "../components/Button";

export default function NotFound() {
  const { title, home, trips } = content.notFound;
  return (
    <div className="wrap py-24 text-center">
      <h1 className="text-4xl font-extrabold">{title}</h1>
      <div className="mt-8 flex justify-center gap-3">
        <Button to="/">{home}</Button>
        <Button to="/trips" variant="secondary">{trips}</Button>
      </div>
    </div>
  );
}
