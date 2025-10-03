import StatsCards from "../StatsCards";

export default function StatsCardsExample() {
  return (
    <div className="p-6 max-w-md">
      <StatsCards total={60} present={45} absent={15} />
    </div>
  );
}
