export type RefundItemProps = {
  id: string;
  name: string;
  category: string;
  amount: number;
  categoryImg: string;
};

type Props = React.ComponentProps<"a"> & {
  data: RefundItemProps;
};

export function RefundItem({ data, ...rest }: Props) {
  return (
    <a
      className="flex items-center gap-3 hover:bg-green-100/50 cursor-pointer rounder-md p-2"
      {...rest}
    >
      <img
        src={data.categoryImg}
        alt="Ícone da categoria"
        className="w-8 h-8"
      />

      <div className="flex flex-col flex-1">
        <b className="text-sm text-gray-100"> {data.name} </b>
        <span className="text-xs text-gray-200"> {data.category} </span>
      </div>

      <span className="text-sm text-gray-100 font-semibold">
        <small className="font-normal text-gray-200">R$ </small>
        {data.amount}
      </span>
    </a>
  );
}
