export default function MyStocks() {
  return (
    <>
      <p className="font-medium text-sm text-black mb-2">My Stocks</p>

      <div className="bg-white rounded-lg p-3 h-fit w-fit">
        <article className="rounded-lg bg-mint-green px-3 py-4 w-fit">
          <div className="flex-items justify-between w-[209px]">
            <p className="flex-items gap-x-2">
              <img src="/assets/stocks/nvidia.svg" alt="" />
              <p className="font-medium text-xs text-black">Nvidia</p>
            </p>

            <p className="text-xs">
              <span className="text-black">NVDA</span>
              <span className="block text-lemon">+5.63</span>
            </p>
          </div>

          <div className="flex-items justify-between mt-5">
            <div>
              <p className="text-grey text-xs">Current Value</p>
              <p className="text-black text-lg font-medium">$203.65</p>
            </div>

            <img src="/assets\stocks/green-graph.svg" alt="" />
          </div>
        </article>
      </div>
    </>
  );
}
