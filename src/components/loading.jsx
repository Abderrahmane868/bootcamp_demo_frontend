export default function Loading() {
  return (
    <div className="w-30 flex flex-col items-center justify-center gap-3 py-10  bg-[#F0EFEF] border-2 border-[#C7C4D8] rounded-xl ">
      <div
        className={`h-8 w-8 border-[3px] rounded-full border-[#E5E2FB] border-t-[#5043c9] animate-spin`}
      />
    </div>
  );
}
