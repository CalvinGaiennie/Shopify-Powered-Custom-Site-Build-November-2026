type Props = {
  message: string;
};

export function AdminErrorBanner({ message }: Props) {
  return (
    <div
      className="border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100"
      role="alert"
    >
      {message}
    </div>
  );
}