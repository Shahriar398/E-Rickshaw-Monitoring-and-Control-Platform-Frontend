type ServiceCardProps = {
  icon: string;
  title: string;
  description: string;
};

export default function ServiceCard({
  icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <article className="bg-white border border-emerald-100 rounded-2xl p-6 shadow-sm">

      <div
        aria-hidden="true"
        className="bg-emerald-50 w-14 h-14 rounded-xl flex items-center justify-center text-3xl"
      >
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-bold text-emerald-950">
        {title}
      </h3>

      <p className="mt-3 text-sm text-gray-600 leading-6">
        {description}
      </p>

    </article>
  );
}