

export interface AnalyticsCardsProps {
  title: string;
  image: string;
  number: number;
  comment: string
}

export function AnalyticsCards(props: AnalyticsCardsProps) {
  return (
    <div className="border-2 border-gray-200 rounded-lg p-4">
      <h1 className="text-xl text-[#220282] font-semibold mb-3">{props.title}</h1>
      <div className="flex items-center justify-between">
        <div className="flex items-center bg-[#220282] rounded-full p-3 w-10 h-10">
          <img src={props.image} alt="" className="w-7 h-7" />
        </div>
        <div>
          <h1 className="text-xl font-semibold">{props.number}</h1>
          <p className="text-gray-500">{props.comment}</p>
        </div>
      </div>
    </div>
  );
}
