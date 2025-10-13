interface StockProps {
  name: string;
  logo: string;
  logoText: string;
  analytics: string;
  currentValue: string;
  cardBg: string;
  analyticsTextColor: string;
  white?: boolean;
}

const stockAnalyticsList: StockProps[] = [
  {
    name: 'Nvidia',
    logo: 'nvidia.svg',
    logoText: 'NVDA',
    analytics: '+5.63',
    currentValue: '$203.65',
    cardBg: 'bg-mint-green',
    analyticsTextColor: 'text-lemon',
  },
  {
    name: 'Meta',
    logo: 'meta.svg',
    logoText: 'META',
    analytics: '-4.44',
    currentValue: '$151.74',
    cardBg: 'bg-lilac',
    analyticsTextColor: 'text-red-1',
    white: true,
  },
  {
    name: 'Tesla Inc',
    logo: 'tesla.svg',
    logoText: 'TSLA',
    analytics: '+17.63',
    currentValue: '$177.93',
    cardBg: 'bg-gold',
    analyticsTextColor: 'text-lemon',
  },
  {
    name: 'Apple Inc',
    logo: 'apple.svg',
    logoText: 'AAPL',
    analytics: '+23.41',
    currentValue: '$145.93',
    cardBg: 'bg-lemon-2',
    analyticsTextColor: 'text-lemon',
  },
];

export default function MyStocks() {
  const getTextColor = (textColor: boolean | undefined) =>
    textColor ? 'text-white' : 'text-black';
  return (
    <>
      <p className="font-medium text-sm text-black mb-2">My Stocks</p>

      <div className="bg-white rounded-lg p-3 h-fit w-fit flex flex-row gap-2">
        {stockAnalyticsList.map((item, index) => (
          <article className={`rounded-lg  px-3 py-4 w-fit ${item.cardBg}`} key={index}>
            <div className="flex-items justify-between w-[209px]">
              <p className="flex-items gap-x-2">
                <img src={`/assets/stocks/${item.logo}`} alt="" />
                <p className={`font-medium text-xs ${getTextColor(item.white)}`}>{item.name}</p>
              </p>

              <p className="text-xs">
                <span className={getTextColor(item.white)}>{item.logoText}</span>
                <span className={`block ${item.analyticsTextColor}`}>{item.analytics}</span>
              </p>
            </div>

            <div className="flex-items justify-between mt-5">
              <div>
                <p className={`${getTextColor(item.white)} text-xs`}>Current Value</p>
                <p className={`${getTextColor(item.white)} text-lg font-medium`}>
                  {item.currentValue}
                </p>
              </div>

              <img
                src={`/assets/stocks/${item.white ? 'white-graph.svg' : 'green-graph.svg'}`}
                alt=""
              />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
