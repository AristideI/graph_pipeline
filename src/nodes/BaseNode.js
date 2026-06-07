import { NodeHandle } from '../components/handle';

export const BaseNode = ({ id, title, handles = [], children }) => {
  return (
    <div className="w-[250px] min-h-[80px] border border-[#555] rounded-lg bg-white dark:bg-gray-800 dark:border-gray-600 shadow-md flex flex-col overflow-visible">
      {handles.map((h) => (
        <NodeHandle key={h.id} {...h} />
      ))}

      <div className="bg-[#1C2536] text-white px-[10px] py-1 rounded-t-[7px] font-semibold text-[13px]">
        {title}
      </div>
      <div className="px-[10px] py-2 flex flex-col gap-[6px] text-[12px] dark:text-gray-200">
        {children}
      </div>
    </div>
  );
};
